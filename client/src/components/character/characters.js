/*
 The characters shown on the welcome / login pages.

 type 'svg'   -> an original character drawn in code. Pupils follow the cursor.
 type 'image' -> YOUR OWN artwork. Put a transparent PNG in  client/public/characters/
                 and add an entry like:

   { id: 'mine', name: 'My hero', type: 'image', src: '/characters/mine.png', accent: '#e8185b' }

 Image characters tilt in 3D and lean toward the cursor.
 (Only use artwork you have the rights to use on a public website.)
*/
export const characters = [
  { id: 'kaze', name: 'Kaze', type: 'svg', accent: '#ff8a3d' },
  { id: 'yoru', name: 'Yoru', type: 'svg', accent: '#8b5cf6' },
  { id: 'hana', name: 'Hana', type: 'svg', accent: '#ec4899' },
];
