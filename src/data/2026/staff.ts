import { fetchStaff } from "@/data/2026/staffApi";

export type { StaffMember } from "@/data/2026/staffApi";

/*
 * ビルド時に fortee のスタッフ API から取ってきた一覧。HTML にはこれで描画しておく。
 * ページを開いたあとは、ブラウザでも同じ API を叩いて最新の一覧に差し替える（OrganizersSection.astro）
 */
export const { boardMembers: BOARD_MEMBERS, eventStaff: EVENT_STAFF } =
  await fetchStaff();
