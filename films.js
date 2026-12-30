// The clip the site opens on. It plays by itself, silently, and does not open.
// Files: media/loops/intro.mp4 and media/posters/intro.jpg, both 4:3
const INTRO = { id: 'intro', a: ['Oussama'], b: ['The GA3'], kind: 'Showreel', client: '', year: '2026', time: '0:14', size: '1080×810', fps: 24, accent: '#f5b83d' };

// The Home section: the films shown right after the opening clip, in this order (ids from the list below)
const HOME = ['yallarun', 'sushisamba', 'natday', 'caprese', 'zontes', 'laty', 'makeup', 'alhazm', 'emotions', 'hangout', 'hawn'];

// The styles, in the order they appear on the wheel and in the grid: [key, name]
const STYLES = [
  ['food', 'Food'],
  ['commercial', 'Commercial'],
  ['beauty', 'Beauty'],
  ['event', 'Events'],
  ['wedding', 'Weddings'],
  ['social', 'Social'],
];

// Every film on the site. Edit this list to add, remove or reorder films inside a style.
//
// id      names the files: media/loops/<id>.mp4, media/posters/<id>.jpg, media/films/<id>.mp4
// a, b    the two halves of the big title (left and right of the frame), one entry per line
// style   which style above the film belongs to
// wide    true for 16:9 films: cropped to 9:16 on the wheel and grid, played in full 16:9
const FILMS = [
  { id: 'sushisamba', style: 'food',       a: ['Sushisamba'],       b: ['Samba', 'Brunch'],   kind: 'Restaurant',     client: 'Sushisamba',     time: '0:36', size: '1080×1920', fps: 50, accent: '#ff7bac' },
  { id: 'caprese',    style: 'food',       a: ['Caprese'],          b: ['Just', 'Pasta'],     kind: 'Pizza & pasta',  client: 'Caprese',        time: '0:08', size: '1080×1920', fps: 50, accent: '#ff9d2e' },
  { id: 'hawn',       style: 'food',       a: ['Hawn'],             b: ['Cafe'],              kind: 'Cafe film',      client: 'Hawn Cafe',      time: '0:30', size: '720×1280',  fps: 30, accent: '#f0b429' },
  { id: 'sassi',      style: 'food',       a: ['Signor'],           b: ['Sassi'],             kind: 'Restaurant',     client: 'Signor Sassi',   time: '0:25', size: '720×1280',  fps: 30, accent: '#a9c94b' },
  { id: 'yadoo',      style: 'food',       a: ['Yadoo'],            b: ['Catering'],          kind: 'Banquet',        client: 'Yadoo',          time: '0:56', size: '1080×1920', fps: 50, accent: '#ff9a3d' },
  { id: 'hamamgy',    style: 'food',       a: ['Hamamgy'],          b: ['Food', 'Film'],      kind: 'Restaurant',     client: 'Hamamgy',        time: '0:26', size: '720×1280',  fps: 26, accent: '#8fd17a' },

  { id: 'natday',     style: 'commercial', a: ['National', 'Day'],  b: ['Suhail'],            kind: 'Campaign',       client: 'Suhail',         time: '0:57', size: '1920×1080', fps: 50, accent: '#e6d3a3', wide: true },
  { id: 'zontes',     style: 'commercial', a: ['Zontes'],           b: ['New', 'Launch'],     kind: 'Launch film',    client: 'Joury Moto',     time: '1:06', size: '2160×3840', fps: 50, accent: '#ff7a1a' },
  { id: 'comingsoon', style: 'commercial', a: ['Coming'],           b: ['Soon'],              kind: 'Teaser',         client: 'Brown Coffee',   time: '0:36', size: '1920×1080', fps: 50, accent: '#a8dce4', wide: true },
  { id: 'cloud',      style: 'commercial', a: ['Business'],         b: ['Cloud'],             kind: 'Office tour',    client: 'Business Cloud', time: '0:20', size: '1080×1920', fps: 50, accent: '#5cc3e8' },

  { id: 'makeup',     style: 'beauty',     a: ['Make-up'],          b: ['Trend'],             kind: 'Make-up',        client: 'Ghamza',         time: '0:21', size: '1080×1920', fps: 24, accent: '#ff5a6e', raw: true },
  { id: 'laha',       style: 'beauty',     a: ['Laha'],             b: ['Salon'],             kind: 'Hair salon',     client: 'Laha Salon',     time: '0:27', size: '1080×1920', fps: 50, accent: '#d9b382' },

  { id: 'yallarun',   style: 'event',      a: ['Yalla', 'Run'],     b: ['X', 'Rumble'],       kind: 'Boxing class',   client: 'Yalla Run Club', time: '0:26', size: '2160×3840', fps: 50, accent: '#ff3b4e' },
  { id: 'alhazm',     style: 'event',      a: ['Tib'],              b: ['Alhazm'],            kind: 'Highlight',      client: 'Tib Alhazm',     time: '0:46', size: '1080×1920', fps: 24, accent: '#5cc3e8' },
  { id: 'hangout',    style: 'event',      a: ['Let’s'],            b: ['Hangout'],           kind: 'Rooftop night',  client: 'Let’s Hangout',  time: '0:23', size: '1080×1920', fps: 25, accent: '#ff8a4c' },
  { id: 'brown',      style: 'event',      a: ['Brown', 'Coffee'],  b: ['The', 'Opening'],    kind: 'Opening film',   client: 'Brown Coffee',   time: '0:44', size: '1080×1920', fps: 50, accent: '#d2a679' },
  { id: 'olioli',     style: 'event',      a: ['Oli Oli'],          b: ['Birthday'],          kind: 'Birthday',       client: 'Oli Oli',        time: '0:44', size: '1080×1920', fps: 50, accent: '#6fb4ff' },
  { id: 'enigrobots', style: 'event',      a: ['Enigrobots'],       b: ['6th', 'Edition'],    kind: 'Competition',    client: 'Enigrobots',     time: '2:54', size: '1280×720',  fps: 30, accent: '#7f9bff', wide: true },

  { id: 'emotions',   style: 'wedding',    a: ['Pure'],             b: ['Emotions'],          kind: 'Wedding shoot',  client: 'Wedding',        time: '0:57', size: '720×1280',  fps: 60, accent: '#e6d3a3' },
  { id: 'inbloom',    style: 'wedding',    a: ['In'],               b: ['Bloom'],             kind: 'Bride to be',    client: 'Wedding',        time: '0:37', size: '1080×1920', fps: 50, accent: '#ff9db0' },
  { id: 'table',      style: 'wedding',    a: ['The', 'Grand'],     b: ['Table'],             kind: 'Dinner',         client: 'Wedding',        time: '0:49', size: '720×1280',  fps: 60, accent: '#4fc6e0' },
  { id: 'finaltouch', style: 'wedding',    a: ['The', 'Final'],     b: ['Touch'],             kind: 'Pre-wedding',    client: 'Wedding',        time: '0:28', size: '720×1280',  fps: 30, accent: '#f3d9c4' },
  { id: 'dance',      style: 'wedding',    a: ['Dance'],            b: ['Till', 'Dawn'],      kind: 'Wedding party',  client: 'Wedding',        time: '0:45', size: '720×1280',  fps: 30, accent: '#b79bff' },

  { id: 'laty',       style: 'social',     a: ['Laty'],             b: ['Seven', 'Questions'], kind: 'Interview',     client: 'Platinum House', time: '1:46', size: '1080×1920', fps: 50, accent: '#52c7c0' },
  { id: 'mishqah',    style: 'social',     a: ['Mishqah'],          b: ['YouTube', 'Teaser'], kind: 'DJ set teaser',  client: 'Mishqah',        time: '0:20', size: '1080×1920', fps: 50, accent: '#e36bff' },
  { id: 'diet',       style: 'social',     a: ['Diet', 'Market'],   b: ['Shuaib', 'Rashed'],  kind: 'Sketch',         client: 'Diet Market',    time: '2:53', size: '720×1280',  fps: 24, accent: '#2fd6a3' },
  { id: 'shu',        style: 'social',     a: ['Shuaib', 'Rashed'], b: ['Series'],            kind: 'Series',         client: 'Shuaib Rashed',  time: '0:50', size: '720×1280',  fps: 25, accent: '#9fd8c4' },
];
