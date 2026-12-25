// The Before / After page, in the order it is shown. Edit this list to add, remove or reorder frames.
//
// id      names the files in media/grades: <id>.mp4 and <id>.jpg.
//         Both are 1440 x 1280: the raw picture on the left half, the final one on the right half, same moment in both.
// flat    true when the left half is an S-Log look made from the final film, because the camera file is missing.
//         Its label then says "S-Log look" and not "Before".
const GRADES = [
  { id: 'cheese',  name: 'Cheese pull',      client: 'Caprese' },
  { id: 'samba',   name: 'Samba brunch',     client: 'Sushisamba', flat: true },
  { id: 'natday',  name: 'National Day',     client: 'Suhail', flat: true },
  { id: 'zontes',  name: 'Zontes launch',    client: 'Joury Moto', flat: true },
  { id: 'makeup',  name: 'Make-up Trend',    client: 'Ghamza' },
  { id: 'chicken', name: 'Chicken platter',  client: 'Yadoo' },
  { id: 'baked',   name: 'Baked pasta',      client: 'Caprese' },
  { id: 'lamb',    name: 'Lamb and rice',    client: 'Yadoo' },
];
