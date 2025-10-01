import { SelectHTMLAttributes } from "react";
import clsx from "clsx";

export default function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={clsx("input", className)} {...props} />;
}
