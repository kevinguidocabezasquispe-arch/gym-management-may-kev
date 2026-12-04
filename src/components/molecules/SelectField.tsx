
"use client";

type SelectFieldProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

export default function SelectField({
  label,
  value,
  options,
  onChange,
}: SelectFieldProps) {
  return (
    <label className="flex items-center gap-2 py-1">

      <span className="w-[115px] shrink-0 text-xs font-semibold text-[#9bd900]">
        {label} :
      </span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-w-0 border-b border-dotted border-gray-500 bg-[#101010] py-1 text-xs text-white outline-none focus:border-[#9bd900]"
      >

        {options.map((option) => (

          <option
            key={option}
            value={option}
          >
            {option}
          </option>

        ))}

      </select>

    </label>
  );
}

