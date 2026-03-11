export type Poi = {
  id: number;
  name: string;
  address: string;
  type: 'restaurant';
  placeId: string;
  latitude: number;
  longitude: number;
};

export const BREDA_CENTER = {
  latitude: 51.5876,
  longitude: 4.7759,
};

export const BREDA_REGION = {
  ...BREDA_CENTER,
  latitudeDelta: 0.04,
  longitudeDelta: 0.04,
};

export const POIS: Poi[] = [
  {
    id: 1,
    name: 'The Boathouse Breda',
    address: 'Haven 10',
    type: 'restaurant',
    placeId: 'ChIJmQT896KfxkcRBDD7zNtIIgI',
    latitude: 51.589,
    longitude: 4.7725,
  },
  {
    id: 2,
    name: 'De Botanist - Bar & Kitchen',
    address: 'Tolbrugstraat 19',
    type: 'restaurant',
    placeId: 'ChIJYa-zFpifxkcR5XVsJS8vaHc',
    latitude: 51.5882,
    longitude: 4.7715,
  },
  {
    id: 3,
    name: "'t Hart van Breda",
    address: 'Grote Markt 4-6',
    type: 'restaurant',
    placeId: 'ChIJi2z8P4efxkcRodNRYJrGP4Y',
    latitude: 51.5878,
    longitude: 4.7768,
  },
  {
    id: 4,
    name: 'Blue Dog Breda',
    address: 'Karnemelkstraat 20a',
    type: 'restaurant',
    placeId: 'ChIJkdvdiMShxkcRx0XbH4CxxWM',
    latitude: 51.5864,
    longitude: 4.7746,
  },
  {
    id: 5,
    name: 'Mr. Moos Bar & Bistro',
    address: 'Grote Markt 40-42',
    type: 'restaurant',
    placeId: 'ChIJV-TmHIefxkcRE_nZ7iJ9fUg',
    latitude: 51.5889,
    longitude: 4.7763,
  },
  {
    id: 6,
    name: 'De Colonie Breda',
    address: 'Grote Markt 26-28',
    type: 'restaurant',
    placeId: 'ChIJpWkmGoefxkcRPoY5WBEr3II',
    latitude: 51.5886,
    longitude: 4.7765,
  },
  {
    id: 7,
    name: 'Restaurant Con Fuego',
    address: 'Grote Markt 24',
    type: 'restaurant',
    placeId: 'ChIJF_T0GYefxkcR_WyjYNJ5SpM',
    latitude: 51.5885,
    longitude: 4.7765,
  },
  {
    id: 8,
    name: 'Bregje Breda',
    address: 'Haven 5A',
    type: 'restaurant',
    placeId: 'ChIJneK314efxkcRmhsK8eg1Zdo',
    latitude: 51.5887,
    longitude: 4.7722,
  },
];
