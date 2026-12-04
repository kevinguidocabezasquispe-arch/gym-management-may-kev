
"use client";

type MembersHeaderProps = {
  search: string;
  onSearchChange: (value: string) => void;
};

export default function MembersHeader({
  search,
  onSearchChange,
}: MembersHeaderProps) {

  return (
    <header
      className="
        shrink-0
        bg-[#a4d900]
        text-black
        pt-[max(10px,env(safe-area-inset-top))]
      "
    >

      {/* BARRA SUPERIOR */}

      <div className="
        flex h-12 items-center
        justify-between px-4
      ">

        <button
          type="button"
          aria-label="Menú"
          className="text-2xl text-white"
        >
          ☰
        </button>

        <div className="flex flex-col items-center">
          <h1 className="
            text-[17px]
            font-black
            tracking-wide
          ">
            GYM MANAGEMENT
          </h1>

          <span className="
            text-[8px]
            font-bold
            tracking-[3px]
          ">
            FITNESS CENTER
          </span>
        </div>

        <span className="text-xl text-white">
          ●
        </span>

      </div>

      {/* BUSCADOR Y SMS */}

      <div className="
        grid grid-cols-[1fr_65px]
        gap-2 px-3 pb-3
      ">

        <label className="
          flex h-11 items-center
          gap-2 rounded-xl
          bg-black px-3 text-white
        ">

          <span className="text-xl">
            ⌕
          </span>

          <input
            type="search"
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Name / Mobile"
            aria-label="Buscar miembros por nombre o celular"
            className="
              w-full min-w-0
              bg-transparent
              text-sm text-white
              outline-none
              placeholder:text-gray-400
            "
          />

        </label>

        <a
          href="sms:"
          className="
            flex h-11
            items-center justify-center
            rounded-xl bg-black
            text-sm font-bold text-white
          "
        >
          SMS
        </a>

      </div>

    </header>
  );
}
