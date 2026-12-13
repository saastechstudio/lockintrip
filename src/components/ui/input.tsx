import * as React from "react";
import { cn } from "@/lib/utils";

const fieldBase =
  "w-full rounded-lg border-2 border-ink/45 bg-transparent px-4 [&>option]:bg-bordeaux-deep [&>option]:text-ivory text-[0.9375rem] text-ink placeholder:text-ink/60 transition-colors duration-200 outline-none focus:border-ink focus:bg-ink/[0.06] aria-[invalid=true]:border-ruby-deep";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => <input ref={ref} className={cn(fieldBase, "h-12", className)} {...props} />,
);
Input.displayName = "Input";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn(fieldBase, "min-h-36 resize-y py-3.5 leading-relaxed", className)} {...props} />
  ),
);
Textarea.displayName = "Textarea";

const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, ...props }, ref) => (
    <select ref={ref} className={cn(fieldBase, "h-12 appearance-none bg-[length:12px] pr-10", className)} {...props} />
  ),
);
Select.displayName = "Select";

export { Input, Textarea, Select, fieldBase };
