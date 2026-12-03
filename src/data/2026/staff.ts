// スタッフの一覧は、ビルドのたびに fortee のスタッフ API から取ってくる
const STAFF_API_URL = "https://fortee.jp/fec-tokyo-2026/api/staff";

/*
 * Board Members に出すロール（fortee で admin 権限を持っている人たち）。
 * API にはロールの名前でまとめた一覧しか返ってこず、admin かどうかは分からないので、ロールの名前で分けている。
 * ここにないロールの人は Event Staff に出す。
 */
const BOARD_ROLES = ["実行委員長", "コアスタッフ"];

type ForteeStaff = {
  id: string;
  name: string;
  url: string | null;
  avatar_url: string | null;
};

type ForteeStaffResponse = {
  // ロールの名前 → そのロールのスタッフ
  staff: Record<string, ForteeStaff[]>;
};

export type StaffMember = {
  id: string;
  name: string;
  role: string;
  // SNS などのリンク。登録していない人は null
  url: string | null;
  // fortee に登録したアイコン。登録していない人は null
  avatarUrl: string | null;
};

const response = await fetch(STAFF_API_URL);
if (!response.ok) {
  throw new Error(
    `fortee のスタッフ一覧を取得できませんでした（${response.status} ${response.statusText}）: ${STAFF_API_URL}`,
  );
}
const { staff } = (await response.json()) as ForteeStaffResponse;

// API が返すロールの順（実行委員長 → コアスタッフ → …）のまま、ロールの中も API の順に並べる
const members: StaffMember[] = Object.entries(staff).flatMap(([role, list]) =>
  list.map(({ id, name, url, avatar_url }) => ({
    id,
    name,
    role,
    url: url || null,
    avatarUrl: avatar_url || null,
  })),
);

export const BOARD_MEMBERS = members.filter(({ role }) =>
  BOARD_ROLES.includes(role),
);

export const EVENT_STAFF = members.filter(
  ({ role }) => !BOARD_ROLES.includes(role),
);
