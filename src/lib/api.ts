
export const MEMBERS_API =
  "https://6b0049897fc363ccff0a01ff.mockapi.io/members";

export interface Member {
  id: string;
  name: string;
  photo?: string;
  mobile?: string;
  gender?: string;
  memberNo?: string | number;
  height?: string;
  weight?: string;
  chest?: string;
  waist?: string;
  birthDate?: string;
  address?: string;
  training?: string;
  plan?: string;
  batchTime?: string;
  joiningDate?: string;
  planExpiry?: string;
  paidAmount?: number | string;
  dueAmount?: number | string;
  paymentMethod?: string;
}

export type MemberInput = Omit<Member, "id">;

export async function getMembers(): Promise<Member[]> {
  const response = await fetch(MEMBERS_API, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Error al cargar miembros");
  }

  return response.json();
}

export async function createMember(
  member: MemberInput
): Promise<Member> {
  const response = await fetch(MEMBERS_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(member),
  });

  if (!response.ok) {
    throw new Error("Error al crear miembro");
  }

  return response.json();
}

export async function updateMember(
  id: string,
  data: Partial<MemberInput>
): Promise<Member> {
  const response = await fetch(`${MEMBERS_API}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Error al actualizar miembro");
  }

  return response.json();
}

export async function deleteMember(id: string): Promise<void> {
  const response = await fetch(`${MEMBERS_API}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Error al eliminar miembro");
  }
}
