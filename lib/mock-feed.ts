export enum Accent {
  Coral = "coral",
  Sky = "sky",
  Lavender = "lavender",
  Sand = "sand",
}

export enum PostKind {
  Achievement = "logro",
  Activity = "actividad",
  Announcement = "anuncio",
}

export type PostAuthor = {
  name: string;
  initials: string;
  accent: Accent;
};

export type Post = {
  id: string;
  kind: PostKind;
  author: PostAuthor;
  audience: string;
  time: string;
  publishedByCurrentUser: boolean;
  body: string;
  photoLabel?: string;
  reactions: number;
  comments: number;
};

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
  childrenCount: 12,
  dateLabel: "martes 17 jun",
};

export const feedPosts: Post[] = [
  {
    id: "post-logro-bruno",
    kind: PostKind.Achievement,
    author: {
      name: "Bruno",
      initials: "B",
      accent: Accent.Sky,
    },
    audience: "familia de Bruno",
    time: "14:20",
    publishedByCurrentUser: true,
    body: "¡Guardó los juguetes sin que se lo pidiéramos y después invitó a los demás a la ronda de cuentos! Un paso enorme.",
    reactions: 4,
    comments: 1,
  },
  {
    id: "post-actividad-torres",
    kind: PostKind.Activity,
    author: {
      name: "Bruno",
      initials: "B",
      accent: Accent.Sky,
    },
    audience: "familia de Bruno",
    time: "09:40",
    publishedByCurrentUser: true,
    body: "Armamos torres con bloques de madera y las medimos con la cinta. Bruno no quería parar de apilar, y probó mil formas de que no se cayeran.",
    photoLabel: "Foto · torres de bloques",
    reactions: 6,
    comments: 2,
  },
  {
    id: "post-anuncio-feria",
    kind: PostKind.Announcement,
    author: {
      name: "Anuncio general",
      initials: "A",
      accent: Accent.Lavender,
    },
    audience: "toda la sala",
    time: "07:50",
    publishedByCurrentUser: true,
    body: "El jueves viene la feria de libros a la sala. Si quieren, pueden mandar un cuento favorito de casa para compartir con el grupo.",
    reactions: 9,
    comments: 3,
  },
];
