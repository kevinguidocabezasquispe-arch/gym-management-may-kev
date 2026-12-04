
"use client";

import Icon from "../atoms/Icon";
import Avatar from "../atoms/Avatar";
import Button from "../atoms/Button";

export type Member = {
  id: string;
  name: string;
  mobile: string;
  memberNo: string;
  planExpiry: string;
  plan: string;
  batchTime: string;
  dueAmount: number | null;
  photo: string;
};

type MemberCardProps = {
  member: Member;
  onDelete: (member: Member) => void;
  deleting: boolean;
};

const actions = [
  { icon: "phone", label: "Call" },
  { icon: "whatsapp", label: "WhatsApp" },
  { icon: "renew", label: "Renew" },
  { icon: "message", label: "Message" },
  { icon: "block", label: "Block" },
];

export default function MemberCard({
  member,
  onDelete,
  deleting,
}: MemberCardProps) {
  return (
    <article className="
      relative min-w-0 overflow-hidden
      rounded-2xl border border-[#8fbd19]
      bg-gradient-to-b from-[#11150b] to-black
      p-2.5
      shadow-[0_3px_12px_rgba(155,217,0,0.10)]
      transition-all duration-200
      hover:border-[#c0ed36]
    ">

      {/* Botón eliminar */}
      <Button
        title="Delete member"
        aria-label={`Delete ${member.name}`}
        disabled={deleting}
        onClick={() => onDelete(member)}
        className="
          absolute right-2 top-2 z-10
          flex h-8 w-8 items-center justify-center
          rounded-lg bg-[#191919]
          text-white transition-colors
          hover:bg-red-950 hover:text-red-400
          disabled:opacity-40
        "
      >
        <Icon name="trash" size={17} />
      </Button>

      {/* Fotografía */}
      <div className="flex justify-center pt-2">
        <div className="
          rounded-full border-2 border-[#a4d900]
          p-[2px] shadow-[0_0_12px_rgba(164,217,0,0.18)]
        ">
          <Avatar
            photo={member.photo}
            name={member.name}
          />
        </div>
      </div>

      {/* Nombre */}
      <h3 className="
        mt-2 min-h-[30px]
        break-words text-center
        text-[11px] font-bold leading-tight
        text-[#b8e63b]
      ">
        {member.name || "Unnamed"}
      </h3>

      {/* Información del miembro */}
      <div className="mt-2 space-y-1.5">

        <div className="flex items-center gap-1.5">
          <Icon name="id" size={13} />

          <span className="text-[9px] text-[#a4d900]">
            M ID:
          </span>

          <span className="text-[10px] font-semibold text-white">
            {member.memberNo || member.id}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[9px] text-[#a4d900]">
            Plan:
          </span>

          <span className="break-words text-[10px] text-white">
            {member.plan || "General"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[9px] text-[#a4d900]">
            Expiry:
          </span>

          <span className="text-[10px] text-white">
            {member.planExpiry || "-"}
          </span>
        </div>

        <div className="flex items-center justify-between gap-1">
          <span className="text-[9px] text-[#a4d900]">
            Due Amount:
          </span>

          <span className="text-[10px] font-bold text-white">
            {member.dueAmount ?? 0}
          </span>
        </div>

      </div>

      {/* Acciones */}
      <div className="
        mt-3 grid grid-cols-5 gap-0.5
        border-t border-[#333]
        pt-2
      ">

        {actions.map((action) => (
          <Button
            key={action.label}
            disabled
            title={action.label}
            aria-label={action.label}
            className="
              flex min-w-0 min-h-[35px]
              flex-col items-center justify-center
              gap-1 rounded-lg
              text-white
              disabled:opacity-90
            "
          >
            <Icon
              name={action.icon}
              size={15}
            />

            <span className="
              whitespace-nowrap
              text-[7px] leading-none
              text-[#b8e63b]
            ">
              {action.label}
            </span>
          </Button>
        ))}

      </div>

    </article>
  );
}
