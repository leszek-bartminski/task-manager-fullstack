from datetime import datetime
from typing import Optional
from sqlmodel import SQLModel, Field

class ProjectBase(SQLModel):
    title: str
    deadline: datetime
    completed: bool = False

class Project(ProjectBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ProjectCreate(ProjectBase):
    pass

class ProjectRead(ProjectBase):
    id: int
    created_at: datetime
    updated_at: datetime

class ProjectUpdate(SQLModel):
    title: Optional[str] = None
    deadline: Optional[datetime] = None
    completed: Optional[bool] = None

class TaskBase(SQLModel):
    title: str
    description: Optional[str] = None
    deadline: datetime
    completed: bool = False
    project_id: Optional[int] = Field(default=None, foreign_key="project.id")

class Task(TaskBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class TaskCreate(TaskBase):
    pass

class TaskRead(TaskBase):
    id: int
    created_at: datetime
    updated_at: datetime

class TaskUpdate(SQLModel):
    title: Optional[str] = None
    description: Optional[str] = None
    deadline: Optional[datetime] = None
    completed: Optional[bool] = None
    project_id: Optional[int] = None
