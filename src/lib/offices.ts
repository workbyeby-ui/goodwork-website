/**
 * Office addresses — single source of truth for the contact page, footer
 * and home page offices section.
 */

export type Office = {
  name: string;
  note?: string;
  lines: string[];
};

export const DUBAI_OFFICES: Office[] = [
  {
    name: "Workspace Downtown Business Center",
    lines: [
      "First Floor, AI Wasi Building",
      "Next to Dubai Mall/Burj Khalifa Metro Station, Exit 2",
      "Sheikh Zayed Road, Dubai - 342001",
    ],
  },
];

export const POLAND_OFFICES: Office[] = [
  {
    name: "KM22.PL sp. z o.o.",
    note: "Sister company",
    lines: ["Kościuszki 27", "85-079 Bydgoszcz"],
  },
  {
    name: "V.I.M Business Group sp. z o.o.",
    note: "Sister company",
    lines: ["Aleja Obrońców Tobruku 3A", "10-092 Olsztyn"],
  },
];
