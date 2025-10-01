import { TextareaHTMLAttributes } from "react";
import clsx from "clsx";

export default function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={clsx("input min-h-[120px]", className)} {...props} />;
}
