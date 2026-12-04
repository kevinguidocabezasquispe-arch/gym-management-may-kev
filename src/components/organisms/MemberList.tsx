"use client";

import MemberCard from "../molecules/MemberCard";
import type { Member } from "../molecules/MemberCard";

type MemberListProps = {
  members: Member[];
  loading: boolean;
  error: string;
  deletingId: string | null;
  onDelete: (member: Member) => void;
};

export default function MemberList({
  members,
  loading,
  error,
  deletingId,
  onDelete,
}: MemberListProps) {
  return (
    <section
      aria-label="Lista de miembros"
      className="
        h-full overflow-y-auto
        px-3 pt-3 pb-4
      "
    >
      {!loading && !error && members.length > 0 && (
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-bold tracking-wider text-[#a4d900]">
            MEMBER DIRECTORY
          </span>

          <span className="rounded-full border border-[#8ebd19] bg-[#101500] px-3 py-1 text-[10px] font-bold text-[#b9e63b]">
            {members.length} MEMBERS
          </span>
        </div>
      )}

      {loading && (
        <div className="py-8 text-center text-sm text-[#9bd900]">
          Loading members...
        </div>
      )}

      {!loading && error && (
        <div className="py-8 text-center text-sm text-red-500">
          {error}
        </div>
      )}

      {!loading && !error && members.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {members.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              onDelete={onDelete}
              deleting={deletingId === member.id}
            />
          ))}
        </div>
      )}

      {!loading && !error && members.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-sm text-[#9bd900]">No members found.</p>
          <p className="mt-2 text-xs text-gray-400">
            Add a new member or change the filters.
          </p>
        </div>
      )}
    </section>
  );
}