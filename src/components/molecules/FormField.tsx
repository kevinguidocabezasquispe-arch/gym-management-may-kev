
import Input from "../atoms/Input";
import type { InputHTMLAttributes } from "react";

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export default function FormField({
  label,
  className = "",
  ...props
}: FormFieldProps) {
  return (
    <label className="flex items-center gap-2 py-1">

      <span className="w-[115px] shrink-0 text-xs font-semibold text-[#9bd900]">
        {label} :
      </span>

      <Input
        {...props}
        className={`border-b border-dotted border-gray-500 py-1 ${className}`}
      />

    </label>
  );
}
