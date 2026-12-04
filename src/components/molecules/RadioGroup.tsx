
"use client";

type RadioGroupProps = {
  label: string;
  name: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

export default function RadioGroup({
  label,
  name,
  value,
  options,
  onChange,
}: RadioGroupProps) {
  return (
    <fieldset className="flex min-w-0 items-center gap-2 border-0 py-1">

      <legend className="sr-only">
        {label}
      </legend>

      <span
        aria-hidden="true"
        className="w-[115px] shrink-0 text-xs font-semibold text-[#9bd900]"
      >
        {label} :
      </span>

      <div className="flex flex-wrap items-center gap-3">

        {options.map((option) => (

          <label
            key={option}
            className="flex items-center gap-1 text-xs text-[#9bd900]"
          >

            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="accent-[#9bd900]"
            />

            {option}

          </label>

        ))}

      </div>

    </fieldset>
  );
}

