// Mock itinerary. All user-visible strings live in i18n keys; this file holds
// only structure + neutral data (times, ids, types).
//
// Item types: place | hotel | restaurant | transport | activity | note

export const itineraryMeta = {
  id: 'andalusia-5d',
  titleKey: 'itinerary.title',
  subtitleKey: 'itinerary.subtitle',
  client: 'Sara Al-Mansour',
  guide: 'Lucia Fernández',
  days: 5,
};

// Helper to build a consistent Unsplash CDN URL with sane sizing.
const u = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=70`;

export const availableItineraries = [
  {
    ...itineraryMeta,
    destinationKey: 'itineraries.available.cards.andalusia.destination',
    statusKey: 'itineraries.available.status.ready',
    startDate: '2026-06-14',
    endDate: '2026-06-18',
    stops: 15,
    image: u('1500530855697-b586d89ba3ee'),
    href: `/itineraries/${itineraryMeta.id}`,
  },
  {
    ...itineraryMeta,
    id: 'levant-4d',
    titleKey: 'itineraries.available.cards.levant.title',
    subtitleKey: 'itineraries.available.cards.levant.subtitle',
    destinationKey: 'itineraries.available.cards.levant.destination',
    client: 'Omar Haddad',
    guide: 'Nadia Saleh',
    days: 4,
    statusKey: 'itineraries.available.status.ready',
    startDate: '2026-07-02',
    endDate: '2026-07-05',
    stops: 11,
    image: u('1549144511-f099e773c147'),
    href: '/itineraries/levant-4d',
  },
  {
    ...itineraryMeta,
    id: 'tuscany-6d',
    titleKey: 'itineraries.available.cards.tuscany.title',
    subtitleKey: 'itineraries.available.cards.tuscany.subtitle',
    destinationKey: 'itineraries.available.cards.tuscany.destination',
    client: 'Maya Fischer',
    guide: 'Marco Bianchi',
    days: 6,
    statusKey: 'itineraries.available.status.ready',
    startDate: '2026-08-10',
    endDate: '2026-08-15',
    stops: 18,
    image: u('1500534623283-312aade485b7'),
    href: '/itineraries/tuscany-6d',
  },
  {
    ...itineraryMeta,
    id: 'japan-7d',
    titleKey: 'itineraries.available.cards.japan.title',
    subtitleKey: 'itineraries.available.cards.japan.subtitle',
    destinationKey: 'itineraries.available.cards.japan.destination',
    client: 'Lina Chen',
    guide: 'Haruto Mori',
    days: 7,
    statusKey: 'itineraries.available.status.ready',
    startDate: '2026-09-03',
    endDate: '2026-09-09',
    stops: 21,
    image: u('1493976040374-85c8e12f0c0e'),
    href: '/itineraries/japan-7d',
  },
];

export const itinerary = [
  {
    day: 1,
    titleKey: 'days.1.title',
    subtitleKey: 'days.1.subtitle',
    stops: [
      { id: 'd1s1', time: '14:30', type: 'transport', image: u('1503376780353-7e6692767b70') },
      { id: 'd1s2', time: '15:30', type: 'hotel',     image: u('1455587734955-081b22074882') },
      { id: 'd1s3', time: '20:00', type: 'restaurant', image: u('1414235077428-338989a2e8c0') },
    ],
  },
  {
    day: 2,
    titleKey: 'days.2.title',
    subtitleKey: 'days.2.subtitle',
    stops: [
      { id: 'd2s1', time: '08:00', type: 'transport', image: u('1469854523086-cc02fe5d8800') },
      { id: 'd2s2', time: '10:00', type: 'activity',  image: u('1543783207-ec64e4d95325') },
      { id: 'd2s3', time: '14:00', type: 'restaurant', image: u('1555396273-367ea4eb4db5') },
    ],
  },
  {
    day: 3,
    titleKey: 'days.3.title',
    subtitleKey: 'days.3.subtitle',
    stops: [
      { id: 'd3s1', time: '09:30', type: 'place',    image: u('1558642084-fd07fae5282e') },
      { id: 'd3s2', time: '12:00', type: 'activity', image: u('1564604761-2c0c9f1a8b6f') },
      { id: 'd3s3', time: '17:00', type: 'hotel',    image: u('1551882547-ff40c63fe5fa') },
    ],
  },
  {
    day: 4,
    titleKey: 'days.4.title',
    subtitleKey: 'days.4.subtitle',
    stops: [
      { id: 'd4s1', time: '09:00', type: 'transport', image: u('1474487548417-781cb71495f3') },
      { id: 'd4s2', time: '11:00', type: 'place',     image: u('1559682468-a6a29e7d9517') },
      { id: 'd4s3', time: '20:30', type: 'activity',  image: u('1535525153412-5a092d46b87d') },
    ],
  },
  {
    day: 5,
    titleKey: 'days.5.title',
    subtitleKey: 'days.5.subtitle',
    stops: [
      { id: 'd5s1', time: '09:00', type: 'transport', image: u('1502920917128-1aa500764cbd') },
      { id: 'd5s2', time: '13:00', type: 'restaurant', image: u('1467003909585-2f8a72700288') },
      { id: 'd5s3', time: '17:30', type: 'transport', image: u('1436491865332-7a61a109cc05') },
    ],
  },
];

// Flat list of stops in journey order — handy for the road rail.
export const allStops = itinerary.flatMap((day) =>
  day.stops.map((stop) => ({ ...stop, day: day.day, dayTitleKey: day.titleKey }))
);

// PrimeIcons mapping per item type.
export const TYPE_ICON = {
  place: 'pi pi-map-marker',
  hotel: 'pi pi-building',
  restaurant: 'pi pi-utensils',
  transport: 'pi pi-car',
  activity: 'pi pi-star',
  note: 'pi pi-info-circle',
};

// All values are CSS custom property references. The actual hex values live in
// src/config/theme.js (light + dark variants) — change them there to re-skin
// the whole system in one place.
export const TYPE_COLOR = {
  place: 'var(--color-type-place)',
  hotel: 'var(--color-type-hotel)',
  restaurant: 'var(--color-type-restaurant)',
  transport: 'var(--color-type-transport)',
  activity: 'var(--color-type-activity)',
  note: 'var(--color-type-note)',
};
