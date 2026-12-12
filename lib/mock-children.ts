import { Accent } from "@/lib/accent";

export enum ConsiderationKind {
  Allergy = "alergia",
  PendingLink = "vinculo",
  Other = "otro",
}

export type ChildConsideration = {
  kind: ConsiderationKind;
  label: string;
};

export type Child = {
  id: string;
  name: string;
  initials: string;
  accent: Accent;
  birthDate: string;
  linkedParents: number;
  considerations: ChildConsideration[];
};

export const children: Child[] = [
  {
    id: "mateo-fernandez",
    name: "Mateo Fernández",
    initials: "M",
    accent: Accent.Sky,
    birthDate: "2022-03-14",
    linkedParents: 2,
    considerations: [
      { kind: ConsiderationKind.Allergy, label: "Alergia al maní" },
    ],
  },
  {
    id: "sofia-mendez",
    name: "Sofía Méndez",
    initials: "S",
    accent: Accent.Rose,
    birthDate: "2023-01-22",
    linkedParents: 1,
    considerations: [],
  },
  {
    id: "benjamin-ruiz",
    name: "Benjamín Ruiz",
    initials: "B",
    accent: Accent.Leaf,
    birthDate: "2021-11-05",
    linkedParents: 2,
    considerations: [],
  },
  {
    id: "valentina-soto",
    name: "Valentina Soto",
    initials: "V",
    accent: Accent.Sun,
    birthDate: "2023-04-09",
    linkedParents: 0,
    considerations: [
      { kind: ConsiderationKind.PendingLink, label: "Padres sin vincular" },
    ],
  },
  {
    id: "tomas-diaz",
    name: "Tomás Díaz",
    initials: "T",
    accent: Accent.Lilac,
    birthDate: "2022-02-27",
    linkedParents: 1,
    considerations: [
      { kind: ConsiderationKind.Allergy, label: "Alergia a la lactosa" },
    ],
  },
  {
    id: "emma-castro",
    name: "Emma Castro",
    initials: "E",
    accent: Accent.Rose,
    birthDate: "2023-03-18",
    linkedParents: 1,
    considerations: [],
  },
  {
    id: "lucas-romero",
    name: "Lucas Romero",
    initials: "L",
    accent: Accent.Sky,
    birthDate: "2021-09-30",
    linkedParents: 1,
    considerations: [],
  },
  {
    id: "olivia-vega",
    name: "Olivia Vega",
    initials: "O",
    accent: Accent.Leaf,
    birthDate: "2023-05-12",
    linkedParents: 1,
    considerations: [],
  },
];
