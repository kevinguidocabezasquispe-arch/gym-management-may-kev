
"use client";

type MembersHeaderProps = {
  membersCount: number;
  search: string;
  memberFilter: string;
  planFilter: string;
  batchFilter: string;
  plans: string[];
  batches: string[];
  onSearchChange: (value: string) => void;
  onMemberChange: (value: string) => void;
  onPlanChange: (value: string) => void;
  onBatchChange: (value: string) => void;
};

export default function MembersHeader({
  membersCount,
  search,
  memberFilter,
  planFilter,
  batchFilter,
  plans,
  batches,
  onSearchChange,
  onMemberChange,
  onPlanChange,
  onBatchChange,
}: MembersHeaderProps) {
  return (
    <header className="shrink-0 bg-[#a4d900] text-black">

      {/* Barra superior */}
      <div className="flex h-14 items-center justify-between px-4">
        <button
          type="button"
          aria-label="Menú"
          className="text-2xl text-white"
        >
          ☰
        </button>

        <div className="flex flex-col items-center">
          <span className="text-lg font-black tracking-wide">
            GYM MANAGEMENT
          </span>
          <span className="text-[9px] font-bold tracking-[3px]">
            FITNESS CENTER
          </span>
        </div>

        <span className="text-2xl font-bold text-white">
          ●
        </span>
      </div>

      {/* Buscador */}
      <div className="grid grid-cols-[1fr_65px] gap-2 px-3 pb-3">
        <label className="flex h-11 items-center gap-2 rounded-xl bg-black px-3 text-white">
          <span className="text-xl">⌕</span>

          <input
            type="search"
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Name / Mobile"
            className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-gray-400"
          />
        </label>

        <a
          href="sms:"
          className="flex h-11 items-center justify-center rounded-xl bg-black text-sm font-bold text-white"
        >
          SMS
        </a>
      </div>

      {/* Filtros */}
      <div className="grid grid-cols-3 gap-2 px-3 pb-3">

        <select
          aria-label="Filtrar miembros"
          value={memberFilter}
          onChange={(event) =>
            onMemberChange(event.target.value)
          }
          className="h-10 min-w-0 rounded-lg border border-black/20 bg-black px-1 text-[11px] font-semibold text-[#c4ed50] outline-none"
        >
          <option value="All">All Member</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
        </select>

        <select
          aria-label="Filtrar planes"
          value={planFilter}
          onChange={(event) =>
            onPlanChange(event.target.value)
          }
          className="h-10 min-w-0 rounded-lg border border-black/20 bg-black px-1 text-[11px] font-semibold text-[#c4ed50] outline-none"
        >
          <option value="All">All Plans</option>
          {plans.map((plan) => (
            <option key={plan} value={plan}>
              {plan}
            </option>
          ))}
        </select>

        <select
          aria-label="Filtrar horarios"
          value={batchFilter}
          onChange={(event) =>
            onBatchChange(event.target.value)
          }
          className="h-10 min-w-0 rounded-lg border border-black/20 bg-black px-1 text-[11px] font-semibold text-[#c4ed50] outline-none"
        >
          <option value="All">All Batch</option>
          {batches.map((batch) => (
            <option key={batch} value={batch}>
              {batch}
            </option>
          ))}
        </select>

      </div>

      {/* Contador */}
      <div className="flex items-center justify-between border-t border-black/10 px-4 py-2">
        <span className="text-xs font-black tracking-widest">
          MEMBERS
        </span>

        <span className="rounded-full bg-black px-3 py-1 text-xs font-bold text-[#b9e63b]">
          {membersCount} MEMBERS
        </span>
      </div>

    </header>
  );
}
