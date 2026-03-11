export type AccessibilityInfo = {
  id: number;
  name: string;
  drempelvrij: boolean;
  invalidentoilet: boolean;
  parkeren: boolean;
  parkerenAfstand: number | null;
  ruimePaden: boolean;
};

export const accessibilityData: AccessibilityInfo[] = [
  {
    id: 1,
    name: 'The Boathouse Breda',
    drempelvrij: true,
    invalidentoilet: true,
    parkeren: true,
    parkerenAfstand: 80,
    ruimePaden: true,
  },
  {
    id: 2,
    name: 'De Botanist - Bar & Kitchen',
    drempelvrij: true,
    invalidentoilet: false,
    parkeren: true,
    parkerenAfstand: 120,
    ruimePaden: true,
  },
  {
    id: 3,
    name: "'t Hart van Breda",
    drempelvrij: true,
    invalidentoilet: true,
    parkeren: true,
    parkerenAfstand: 50,
    ruimePaden: false,
  },
  {
    id: 4,
    name: 'Blue Dog Breda',
    drempelvrij: false,
    invalidentoilet: false,
    parkeren: true,
    parkerenAfstand: 200,
    ruimePaden: false,
  },
  {
    id: 5,
    name: 'Mr. Moos Bar & Bistro',
    drempelvrij: true,
    invalidentoilet: true,
    parkeren: true,
    parkerenAfstand: 60,
    ruimePaden: true,
  },
  {
    id: 6,
    name: 'De Colonie Breda',
    drempelvrij: false,
    invalidentoilet: true,
    parkeren: false,
    parkerenAfstand: null,
    ruimePaden: true,
  },
  {
    id: 7,
    name: 'Restaurant Con Fuego',
    drempelvrij: true,
    invalidentoilet: true,
    parkeren: true,
    parkerenAfstand: 40,
    ruimePaden: true,
  },
  {
    id: 8,
    name: 'Bregje Breda',
    drempelvrij: false,
    invalidentoilet: false,
    parkeren: true,
    parkerenAfstand: 150,
    ruimePaden: false,
  },
];

