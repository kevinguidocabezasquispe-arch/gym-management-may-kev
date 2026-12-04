
"use client";

import Link from "next/link";
import MembersHeader from "../organisms/MembersHeader";
import MemberList from "../organisms/MemberList";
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
    <main className="min-h-[100svh] bg-black text-white">

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[440px] flex-col overflow-hidden bg-[#050505]">

        {/* Encabezado y filtros */}
        <MembersHeader
          membersCount={members.length}
          search={search}
          memberFilter={memberFilter}
          planFilter={planFilter}
          batchFilter={batchFilter}
          plans={plans}
          batches={batches}
          onSearchChange={onSearchChange}
          onMemberChange={onMemberChange}
          onPlanChange={onPlanChange}
          onBatchChange={onBatchChange}
        />

        {/* Listado de miembros */}
        <MemberList
          members={members}
          loading={loading}
          error={error}
          deletingId={deletingId}
          onDelete={onDelete}
        />

        {/* Botón flotante para agregar */}
        <Link
          href="/add-member"
          aria-label="Agregar miembro"
          className="fixed z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#f21c27] text-4xl font-light text-white shadow-xl transition-transform active:scale-90"
          style={{
            right: "max(16px, calc((100vw - 440px) / 2 + 16px))",
            bottom: "calc(82px + env(safe-area-inset-bottom))",
          }}
        >
          +
        </Link>

        {/* Navegación inferior */}
        <nav
          aria-label="Navegación principal"
          className="fixed bottom-0 left-1/2 z-20 grid w-full max-w-[440px] -translate-x-1/2 grid-cols-3 border-t border-white/10 bg-[#252525] px-3 pt-2"
          style={{
            paddingBottom: "max(9px, env(safe-area-inset-bottom))",
          }}
        >

          <Link
            href="/members"
            className="flex min-h-12 flex-col items-center justify-center gap-1 text-[#b9e63b]"
          >
            <span className="text-xl">♙</span>
            <span className="text-[10px] font-bold">
              Members
            </span>
          </Link>

          <Link
            href="/select-plan"
            className="flex min-h-12 flex-col items-center justify-center gap-1 text-white"
          >
            <span className="text-xl">▤</span>
            <span className="text-[10px]">
              Plans
            </span>
          </Link>

          <Link
            href="/add-member"
            className="flex min-h-12 flex-col items-center justify-center gap-1 text-white"
          >
            <span className="text-xl">＋</span>
            <span className="text-[10px]">
              Add Member
            </span>
          </Link>

        </nav>

      </div>
    </main>
  );
}
