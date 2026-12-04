"use client";

import Link from "next/link";
import Icon from "../atoms/Icon";

export default function BottomNavigation() {
  return (
    <nav
      aria-label="Bottom navigation"
      className="
        h-[64px]
        border-t border-white/10
        bg-[#2d2d2d]
        px-2
        grid grid-cols-5
        items-center
      "
    >
      <Link
        href="/members"
        className="flex flex-col items-center justify-center gap-1 text-[#a4d900]"
      >
        <Icon name="members" size={19} />
        <span className="text-[9px] leading-none">Members</span>
      </Link>

      <button className="flex flex-col items-center justify-center gap-1 text-white">
        <Icon name="dashboard" size={19} />
        <span className="text-[9px] leading-none">Dashboard</span>
      </button>

      <button className="flex flex-col items-center justify-center gap-1 text-white">
        <Icon name="collection" size={19} />
        <span className="text-[9px] leading-none">Collection</span>
      </button>

      <button className="flex flex-col items-center justify-center gap-1 text-white">
        <Icon name="gym" size={19} />
        <span className="text-[9px] leading-none">Gym</span>
      </button>

      <button className="flex flex-col items-center justify-center gap-1 text-white">
        <Icon name="report" size={19} />
        <span className="text-[9px] leading-none">Today Report</span>
      </button>
    </nav>
  );
}