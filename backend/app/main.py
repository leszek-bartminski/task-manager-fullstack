import os
from datetime import datetime
from typing import List, Optional

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select

from .db import init_db, get_session
from .models import (
    Project, ProjectCreate, ProjectRead, ProjectUpdate,
    Task, TaskCreate, TaskRead, TaskUpdate
)

app = FastAPI(title="Task Manager API")

# CORS
origins_env = os.getenv("CORS_ORIGINS", "")
origins = [o.strip() for o in origins_env.split(",") if o.strip()] or ["*"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    init_db()

# ---- Projects ----
@app.get("/projects", response_model=List[ProjectRead])
def list_projects(session: Session = Depends(get_session)):
    return session.exec(select(Project)).all()

@app.post("/projects", response_model=ProjectRead)
def create_project(data: ProjectCreate, session: Session = Depends(get_session)):
    obj = Project(**data.dict())
    session.add(obj)
    session.commit()
    session.refresh(obj)
    return obj

@app.get("/projects/{project_id}", response_model=ProjectRead)
def get_project(project_id: int, session: Session = Depends(get_session)):
    obj = session.get(Project, project_id)
    if not obj:
        raise HTTPException(404, "Project not found")
    return obj

@app.put("/projects/{project_id}", response_model=ProjectRead)
def update_project(project_id: int, data: ProjectUpdate, session: Session = Depends(get_session)):
    obj = session.get(Project, project_id)
    if not obj:
        raise HTTPException(404, "Project not found")
    for k, v in data.dict(exclude_unset=True).items():
        setattr(obj, k, v)
    obj.updated_at = datetime.utcnow()
    session.add(obj)
    session.commit()
    session.refresh(obj)
    return obj

@app.delete("/projects/{project_id}")
def delete_project(project_id: int, session: Session = Depends(get_session)):
    obj = session.get(Project, project_id)
    if not obj:
        raise HTTPException(404, "Project not found")
    session.delete(obj)
    session.commit()
    return {"ok": True}

@app.get("/projects/{project_id}/tasks", response_model=List[TaskRead])
def project_tasks(project_id: int, session: Session = Depends(get_session)):
    if not session.get(Project, project_id):
        raise HTTPException(404, "Project not found")
    return session.exec(select(Task).where(Task.project_id == project_id)).all()

@app.post("/projects/{project_id}/tasks/{task_id}/link")
def link_task(project_id: int, task_id: int, session: Session = Depends(get_session)):
    project = session.get(Project, project_id)
    task = session.get(Task, task_id)
    if not project or not task:
        raise HTTPException(404, "Project or Task not found")
    task.project_id = project_id
    task.updated_at = datetime.utcnow()
    session.add(task)
    session.commit()
    return {"ok": True}

@app.delete("/projects/{project_id}/tasks/{task_id}/unlink")
def unlink_task(project_id: int, task_id: int, session: Session = Depends(get_session)):
    task = session.get(Task, task_id)
    if not task or task.project_id != project_id:
        raise HTTPException(404, "Task not linked to project")
    task.project_id = None
    task.updated_at = datetime.utcnow()
    session.add(task)
    session.commit()
    return {"ok": True}

# ---- Tasks ----
@app.get("/tasks", response_model=List[TaskRead])
def list_tasks(
    completed: Optional[bool] = None,
    overdue: Optional[bool] = None,
    project_id: Optional[int] = None,
    session: Session = Depends(get_session)
):
    stmt = select(Task)
    if completed is not None:
        stmt = stmt.where(Task.completed == completed)
    if project_id is not None:
        stmt = stmt.where(Task.project_id == project_id)
    tasks = session.exec(stmt).all()
    if overdue is not None:
        now = datetime.utcnow()
        tasks = [t for t in tasks if ((t.deadline < now) == overdue) and not (completed is True and t.completed is False)]
    return tasks

@app.post("/tasks", response_model=TaskRead)
def create_task(data: TaskCreate, session: Session = Depends(get_session)):
    obj = Task(**data.dict())
    session.add(obj)
    session.commit()
    session.refresh(obj)
    return obj

@app.get("/tasks/{task_id}", response_model=TaskRead)
def get_task(task_id: int, session: Session = Depends(get_session)):
    obj = session.get(Task, task_id)
    if not obj:
        raise HTTPException(404, "Task not found")
    return obj

@app.put("/tasks/{task_id}", response_model=TaskRead)
def update_task(task_id: int, data: TaskUpdate, session: Session = Depends(get_session)):
    obj = session.get(Task, task_id)
    if not obj:
        raise HTTPException(404, "Task not found")
    for k, v in data.dict(exclude_unset=True).items():
        setattr(obj, k, v)
    obj.updated_at = datetime.utcnow()
    session.add(obj)
    session.commit()
    session.refresh(obj)
    return obj

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int, session: Session = Depends(get_session)):
    obj = session.get(Task, task_id)
    if not obj:
        raise HTTPException(404, "Task not found")
    session.delete(obj)
    session.commit()
    return {"ok": True}

@app.patch("/tasks/{task_id}/complete", response_model=TaskRead)
def complete_task(task_id: int, session: Session = Depends(get_session)):
    task = session.get(Task, task_id)
    if not task:
        raise HTTPException(404, "Task not found")
    task.completed = True
    task.updated_at = datetime.utcnow()
    session.add(task)

    # If all tasks in the project are complete -> mark project complete
    if task.project_id:
        project_tasks = session.exec(select(Task).where(Task.project_id == task.project_id)).all()
        if project_tasks and all(t.completed for t in project_tasks):
            project = session.get(Project, task.project_id)
            if project and not project.completed:
                project.completed = True
                project.updated_at = datetime.utcnow()
                session.add(project)
    session.commit()
    session.refresh(task)
    return task
