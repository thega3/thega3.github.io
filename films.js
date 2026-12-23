// Every film on the site. Edit this file to add, remove or reorder films.
//
// id      names the files: media/loops/<id>.mp4, media/posters/<id>.jpg, media/films/<id>.mp4
// a, b    the two halves of the big title (left and right of the frame), one entry per line
// group   commercial, wedding or event: which filter the film sits under in the grid
// wheel   true puts it on the home wheel, in the order written here
// wide    true for 16:9 films: cropped to 9:16 on the wheel and grid, played in full 16:9
const FILMS = [
  { id: 'hawn',        a: ['Hawn'],             b: ['Cafe'],              group: 'commercial', kind: 'Cafe film',      client: 'Hawn Cafe',       time: '0:30', size: '720×1280',  fps: 30, accent: '#f0b429', wheel: true },
  { id: 'zontes',      a: ['Zontes'],           b: ['New', 'Launch'],     group: 'commercial', kind: 'Launch film',    client: 'Joury Moto',      time: '1:06', size: '2160×3840', fps: 50, accent: '#ff7a1a', wheel: true },
  { id: 'makeup',      a: ['Make-up'],          b: ['Trend'],             group: 'commercial', kind: 'Beauty',         client: 'Ghamza',          time: '0:21', size: '1080×1920', fps: 24, accent: '#ff5a6e', wheel: true, raw: true },
  { id: 'alhazm',      a: ['Tib'],              b: ['Alhazm'],            group: 'commercial', kind: 'Highlight',      client: 'Tib Alhazm',      time: '0:46', size: '1080×1920', fps: 24, accent: '#5cc3e8', wheel: true },
  { id: 'sassi',       a: ['Signor'],           b: ['Sassi'],             group: 'commercial', kind: 'Restaurant',     client: 'Signor Sassi',    time: '0:25', size: '720×1280',  fps: 30, accent: '#a9c94b', wheel: true },
  { id: 'brown',       a: ['Brown', 'Coffee'],  b: ['The', 'Opening'],    group: 'commercial', kind: 'Opening film',   client: 'Brown Coffee',    time: '0:44', size: '1080×1920', fps: 50, accent: '#d2a679', wheel: true },
  { id: 'diet',        a: ['Diet', 'Market'],   b: ['Shuaib', 'Rashed'],  group: 'commercial', kind: 'Social content', client: 'Diet Market',     time: '2:53', size: '720×1280',  fps: 24, accent: '#2fd6a3', wheel: true },
  { id: 'natday',      a: ['National', 'Day'],  b: ['Suhail'],            group: 'commercial', kind: 'Campaign',       client: 'Suhail',          time: '0:57', size: '1920×1080', fps: 50, accent: '#e6d3a3', wheel: true, wide: true },

  { id: 'cloud',       a: ['Business'],         b: ['Cloud'],             group: 'commercial', kind: 'Commercial',     client: 'Business Cloud',  time: '0:20', accent: '#5cc3e8' },
  { id: 'hamamgy',     a: ['Hamamgy'],          b: [],                    group: 'commercial', kind: 'Restaurant',     client: 'Hamamgy',         time: '0:26', accent: '#ff7a1a' },
  { id: 'shu',         a: ['Shuaib', 'Rashed'], b: ['Series'],            group: 'commercial', kind: 'Social content', client: 'Shuaib Rashed',   time: '0:50', accent: '#2fd6a3' },

  { id: 'inbloom',     a: ['In'],               b: ['Bloom'],             group: 'wedding',    kind: 'Bride to be',    client: '', time: '0:37', accent: '#ff9db0' },
  { id: 'emotions',    a: ['Pure'],             b: ['Emotions'],          group: 'wedding',    kind: 'Wedding shoot',  client: '', time: '0:57', accent: '#e6d3a3' },
  { id: 'table',       a: ['The Grand'],        b: ['Table'],             group: 'wedding',    kind: 'Dinner event',   client: '', time: '0:49', accent: '#f0b429' },
  { id: 'finaltouch',  a: ['The Final'],        b: ['Touch'],             group: 'wedding',    kind: 'Pre-wedding',    client: '', time: '0:28', accent: '#f3d9c4' },
  { id: 'dance',       a: ['Dance'],            b: ['Till', 'Dawn'],      group: 'wedding',    kind: 'Wedding party',  client: '', time: '0:45', accent: '#b79bff' },

  { id: 'comingsoon',  a: ['Coming'],           b: ['Soon'],              group: 'event',      kind: 'Teaser',         client: 'Brown Coffee',    time: '0:36', accent: '#d2a679', wide: true },
  { id: 'enigrobots',  a: ['Enigrobots'],       b: ['6th', 'Edition'],    group: 'event',      kind: 'Event film',     client: 'Enigrobots',      time: '2:54', accent: '#7f9bff', wide: true },
];
