export interface Photo {
  k: string;
  cap: string;
  day: string;
  ev: string;
  by: string;
  id: string;
  w: number;
  h: number;
}

export interface DayConfig {
  id: string;
  name: string;
  date: string;
  c: string;
  fg: string;
  dot: string;
  blurb: string;
  evs: string[];
}

export interface VidConfig {
  t: string;
  s: string;
  /** Thumbnail key — an f/{th}.jpg photo key used as poster when po is absent. */
  th?: string;
  /** Event name — used to find a poster photo when th is absent. */
  ev?: string;
  /** Video filename (without v/ prefix), e.g. "recap.mp4". */
  pv?: string;
  /** Poster filename (without v/ prefix), e.g. "recap.jpg". */
  po?: string;
  /** Google Drive 4:3 file URL, empty string = coming soon. */
  r43: string;
  /** Google Drive 9:16 file URL, empty string = coming soon. */
  r916: string;
}

export const DAYS: DayConfig[] = [
  {
    id: 'wed',
    name: 'Wednesday',
    date: 'Wed, Dec 2',
    c: '#0E1A3A',
    fg: '#F2EAD8',
    dot: '#C77B4A',
    blurb: 'Seed2Table: the Rise and Raise breakfast in the Gallery Room and the investor night.',
    evs: ['Seed2Table'],
  },
  {
    id: 'thu',
    name: 'Thursday',
    date: 'Thu, Dec 3',
    c: '#0F4A3A',
    fg: '#F3EBDA',
    dot: '#E2BE62',
    blurb:
      'Morning in the lobby gallery, the Women Funding the World panel, a gallery ribbon cutting, the 3rd annual Family Office Forum and the World Peace Gala.',
    evs: [
      'Morning in the lobby gallery',
      'Women Funding the World',
      'Lobby talks and ribbon cutting',
      'Family Office Forum',
      'World Peace Gala',
    ],
  },
  {
    id: 'fri',
    name: 'Friday',
    date: 'Fri, Dec 4',
    c: '#F49AAE',
    fg: '#5A1232',
    dot: '#5A1232',
    blurb: 'The 2nd annual BitBasel Day, the inaugural .ART Award and Space Sessions into the night.',
    evs: ['BitBasel Day', 'Lobby and red carpet', '.ART Award', 'Space Sessions'],
  },
  {
    id: 'sat',
    name: 'Saturday',
    date: 'Sat, Dec 5',
    c: '#FED100',
    fg: '#0B0B0B',
    dot: '#0B0B0B',
    blurb: 'The 25th Sagamore Brunch by the pool, then the inaugural Jamaica Basel.',
    evs: ['25th Sagamore Brunch', 'Jamaica Basel'],
  },
  {
    id: 'art',
    name: 'On the walls',
    date: 'All week',
    c: '#111111',
    fg: '#FFFFFF',
    dot: '#BDBDBD',
    blurb: 'The art and the venue: works in the lobby, the Gallery Room, the garden and the tent.',
    evs: ['The art and the venue'],
  },
];

export const VIDS: VidConfig[] = [
  {
    t: 'Full week recap',
    s: 'The Next Renaissance, Dec 2 to 5',
    th: 'ben6812',
    pv: 'recap.mp4',
    po: 'recap.jpg',
    r43: 'https://drive.google.com/file/d/1kPEQKppTFTHEzGQBAK5GAoTjkgKpy74M/view',
    r916: 'https://drive.google.com/file/d/1HUOBv1fLTlfp3XACqqWTeEGIrTaLBJO8/view',
  },
  {
    t: 'Wednesday',
    s: 'Edge of Tomorrow and Seed2Table',
    ev: 'Seed2Table',
    r43: '',
    r916: '',
  },
  {
    t: 'Thursday',
    s: 'Women Funding the World Breakfast, Family Office Forum, World Peace Gala',
    ev: 'Family Office Forum',
    r43: '',
    r916: '',
  },
  {
    t: 'Friday',
    s: 'BitBasel Day, .ART Award, Space Sessions',
    ev: 'BitBasel Day',
    r43: '',
    r916: '',
  },
  {
    t: 'Sagamore Brunch',
    s: 'The 25th Sagamore Brunch, Saturday',
    ev: '25th Sagamore Brunch',
    r43: '',
    r916: '',
  },
  {
    t: 'Jamaica Basel',
    s: 'The inaugural Jamaica Basel, Saturday night',
    ev: 'Jamaica Basel',
    pv: 'jb.mp4',
    po: 'jb.jpg',
    r43: 'https://drive.google.com/file/d/18kvzgm1ZmEiKYDfQfk9fBcqdTxWGfiQo/view',
    r916: 'https://drive.google.com/file/d/1s-KDxaEy4lTs9BXDq72jYql1HONsPBxM/view',
  },
];
