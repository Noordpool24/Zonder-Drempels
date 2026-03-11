export type RestaurantHours = {
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
};

export type RestaurantInfo = {
  id: number;
  name: string;
  phone: string;
  website: string;
  hours: RestaurantHours;
};

export const restaurantInfo: RestaurantInfo[] = [
  {
    id: 1,
    name: 'The Boathouse Breda',
    phone: '+31 6 15507008',
    website: 'http://www.theboathousebreda.nl/',
    hours: {
      monday: '11:00 - 00:00',
      tuesday: '11:00 - 00:00',
      wednesday: '11:00 - 00:00',
      thursday: '11:00 - 00:00',
      friday: '11:00 - 01:00',
      saturday: '11:00 - 01:00',
      sunday: '11:00 - 00:00',
    },
  },
  {
    id: 2,
    name: 'De Botanist - Bar & Kitchen',
    phone: '+31 76 720 0010',
    website: 'https://www.debotanistbreda.nl/',
    hours: {
      monday: '11:00 - 00:00',
      tuesday: '11:00 - 00:00',
      wednesday: '11:00 - 00:00',
      thursday: '11:00 - 00:00',
      friday: '11:00 - 01:00',
      saturday: '11:00 - 01:00',
      sunday: '11:00 - 00:00',
    },
  },
  {
    id: 3,
    name: "'t Hart van Breda",
    phone: '+31 76 521 7506',
    website: 'https://www.hartvanbreda.nl/',
    hours: {
      monday: '10:00 - 01:00',
      tuesday: '10:00 - 01:00',
      wednesday: '10:00 - 01:00',
      thursday: '10:00 - 02:00',
      friday: '10:00 - 02:00',
      saturday: '10:00 - 02:00',
      sunday: '10:00 - 01:00',
    },
  },
  {
    id: 4,
    name: 'Blue Dog Breda',
    phone: '+31 76 303 0525',
    website: 'https://bluedogbreda.nl/',
    hours: {
      monday: 'Gesloten',
      tuesday: 'Gesloten',
      wednesday: 'Gesloten',
      thursday: '16:30 - 23:00',
      friday: '12:00 - 23:00',
      saturday: '12:00 - 23:00',
      sunday: '12:00 - 23:00',
    },
  },
  {
    id: 5,
    name: 'Mr. Moos Bar & Bistro',
    phone: '+31 76 521 1080',
    website: 'http://www.mrmoos.nl/',
    hours: {
      monday: '12:00 - 00:00',
      tuesday: '12:00 - 00:00',
      wednesday: '12:00 - 00:00',
      thursday: '12:00 - 00:00',
      friday: '12:00 - 00:00',
      saturday: '12:00 - 00:00',
      sunday: '12:00 - 00:00',
    },
  },
  {
    id: 6,
    name: 'De Colonie Breda',
    phone: '+31 76 521 4082',
    website: 'https://breda.colonie.nl/',
    hours: {
      monday: '09:00 - 23:00',
      tuesday: '09:00 - 23:00',
      wednesday: '09:00 - 23:00',
      thursday: '09:00 - 23:00',
      friday: '09:00 - 00:00',
      saturday: '09:00 - 00:00',
      sunday: '09:00 - 23:00',
    },
  },
  {
    id: 7,
    name: 'Restaurant Con Fuego',
    phone: '+31 76 870 0179',
    website: 'http://www.restaurantconfuego.nl/',
    hours: {
      monday: '12:00 - 21:30',
      tuesday: '12:00 - 21:30',
      wednesday: '17:00 - 21:30',
      thursday: '17:00 - 21:30',
      friday: '17:00 - 22:00',
      saturday: '12:00 - 22:00',
      sunday: '12:00 - 21:00',
    },
  },
  {
    id: 8,
    name: 'Bregje Breda',
    phone: '+31 76 737 0023',
    website: 'https://bregje.nl/',
    hours: {
      monday: '17:00 - 22:00',
      tuesday: '17:00 - 22:00',
      wednesday: '17:00 - 22:00',
      thursday: '17:00 - 22:00',
      friday: '17:00 - 22:00',
      saturday: '17:00 - 22:00',
      sunday: '17:00 - 22:00',
    },
  },
];

