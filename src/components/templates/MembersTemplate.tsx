"use client";

import Link from "next/link";
import Icon from "../atoms/Icon";
import MembersHeader from "../organisms/MembersHeader";
import MemberFilters from "../molecules/MemberFilters";
import MemberList from "../organisms/MemberList";
import BottomNavigation from "../organisms/BottomNavigation";
import type { Member } from "../molecules/MemberCard";

type MembersTemplateProps = {
  members: Member[];
  search: string;
  memberFilter: string;
  planFilter: string;
  batchFilter: string;
  plans: string[];
  batches: string[];
  loading: boolean;
  error: string;
  deletingId: string | null;

  onSearchChange: (value: string) => void;
  onMemberChange: (value: string) => void;
  onPlanChange: (value: string) => void;
  onBatchChange: (value: string) => void;
  onDelete: (member: Member) => void;
};

export default function MembersTemplate({
  members,
  search,
  memberFilter,
  planFilter,
  batchFilter,
  plans,
  batches,
  loading,
  error,
  deletingId,
  onSearchChange,
  onMemberChange,
  onPlanChange,
  onBatchChange,
  onDelete,
}: MembersTemplateProps) {
  return (
    <main
      translate="no"
      className="
        min-h-screen w-full
        bg-[#d9d9de]
        flex items-center justify-center
        p-3 sm:p-6
      "
    >
      {/* Marco tipo teléfono */}
      <div
        className="
          relative
          h-[860px] w-[395px]
          max-w-[95vw]
          max-h-[95vh]
          rounded-[38px]
          border-[6px] border-[#1b1b1b]
          bg-black
          shadow-[0_10px_40px_rgba(0,0,0,0.35)]
          overflow-hidden
        "
      >
        {/* notch / isla superior */}
        <div
          className="
            absolute left-1/2 top-2 z-50
            h-6 w-32 -translate-x-1/2
            rounded-full bg-[#111]
          "
        />

        {/* lado derecho tipo botones */}
        <div className="absolute right-0 top-28 z-40 h-20 w-1 rounded-l-full bg-[#2f2f2f]" />
        <div className="absolute right-0 top-52 z-40 h-16 w-1 rounded-l-full bg-[#2f2f2f]" />

        {/* pantalla interna */}
        <div
          className="
            absolute inset-[8px]
            rounded-[30px]
            bg-[#080808]
            overflow-hidden
            flex flex-col
          "
        >
          {/* scroll interno de la app */}
          <div className="relative flex h-full min-h-0 flex-col overflow-hidden">
            <div className="shrink-0">
              <MembersHeader
                search={search}
                onSearchChange={onSearchChange}
              />
            </div>

            <div className="shrink-0">
              <MemberFilters
                memberFilter={memberFilter}
                planFilter={planFilter}
                batchFilter={batchFilter}
                plans={plans}
                batches={batches}
                onMemberChange={onMemberChange}
                onPlanChange={onPlanChange}
                onBatchChange={onBatchChange}
              />
            </div>

            <div className="min-h-0 flex-1">
              <MemberList
                members={members}
                loading={loading}
                error={error}
                deletingId={deletingId}
                onDelete={onDelete}
              />
            </div>

            {/* Botón flotante DENTRO de la pantalla */}
            <Link
              href="/add-member"
              aria-label="Agregar miembro"
              className="
                absolute bottom-[72px] right-4 z-30
                flex h-14 w-14 items-center justify-center
                rounded-full bg-[#ff202b]
                text-white shadow-[0_6px_20px_rgba(255,32,43,0.45)]
                transition-transform active:scale-95
              "
            >
              <Icon name="plus" size={30} />
            </Link>

            {/* menú inferior DENTRO de la pantalla */}
            <div className="shrink-0">
              <BottomNavigation />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}