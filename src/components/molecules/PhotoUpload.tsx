
"use client";

import Avatar from "../atoms/Avatar";
import type { ChangeEvent } from "react";

type PhotoUploadProps = {
  photo: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export default function PhotoUpload({
  photo,
  onChange,
}: PhotoUploadProps) {
  return (
    <div className="flex items-center gap-2 py-1">

      <span className="w-[115px] shrink-0 text-xs font-semibold text-[#9bd900]">
        Upload Photo :
      </span>

      <div className="flex flex-1 items-center gap-2">

        <label className="cursor-pointer rounded-lg border border-gray-400 px-4 py-1.5 text-xs text-[#9bd900] hover:border-[#9bd900]">

          <span className="flex items-center gap-1">

            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 16V3M7 8l5-5 5 5M4 16v5h16v-5" />
            </svg>

            Upload

          </span>

          <input
            type="file"
            accept="image/*"
            onChange={onChange}
            className="sr-only"
          />

        </label>

        {photo && (
          <Avatar
            photo={photo}
            name="Preview"
          />
        )}

      </div>

    </div>
  );
}
