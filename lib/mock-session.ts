export type SessionUser = {
  name: string;
  initials: string;
  roleLabel: string;
  room: string;
  roomShort: string;
};

export type RoomSummary = {
  roomLabel: string;
  childrenCount: number;
  dateLabel: string;
};

export const sessionUser: SessionUser = {
  name: "Caro Giménez",
  initials: "C",
  roleLabel: "Maestra · Soles",
  room: "Sala Soles",
  roomShort: "Soles",
};

export const roomSummary: RoomSummary = {
  roomLabel: "Sala Soles",
  childrenCount: 8,
  dateLabel: "martes 17 jun",
};

// Fecha del escenario mock: 2025-06-17 fue martes y coincide con dateLabel.
export const referenceDate = "2025-06-17";
