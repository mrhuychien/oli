/* Quân cờ Oli. Các hình dùng chung đế và cùng hướng sáng ở góc trái. */
globalThis.OliPiece = (() => {
  const pieces = new Map();
  for (const white of [true, false]) {
    const ink = white ? '#213951' : '#101d35';
    const body = white ? '#fffef7' : '#334563';
    const shade = white ? '#c9ddea' : '#1d2d4c';
    const light = white ? '#fff' : '#637b9b';
    const edge = white ? '#a0b9d0' : '#879cbc';
    const paint = (fill, d) => '<path fill="'+fill+'" d="'+d+'"/>';
    const line = (color, d, w=3) =>
      '<path fill="none" stroke="'+color+'" stroke-width="'+w+'" d="'+d+'"/>';
    const form = (d, shadow, shine='') =>
      paint(body, d) + paint(shade, shadow) + (shine && line(light, shine)) + line(ink, d, 3.2);
    const ball = (x, y, r) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+
      '" fill="'+body+'" stroke="'+ink+'" stroke-width="3"/>';
    const foot = form(
      'M17 48H47Q51 48 53 53L54 55Q55 59 51 59H13Q9 59 10 55L11 53Q13 48 17 48Z',
      'M11 54H40Q46 54 46 48Q52 48 54 55Q55 59 51 59H13Q9 59 11 54Z',
      'M16 52H28');
    const stem = form(
      'M22 32H42Q42 41 48 48H16Q22 41 22 32Z',
      'M22 32H42Q42 41 48 48H33Q37 44 36 39L21 38Z',
      'M25 40L24 44');
    const collar = (y) => '<rect x="18" y="'+y+'" width="28" height="6" rx="3" fill="'+
      body+'" stroke="'+ink+'" stroke-width="3"/>';
    const shapes = {
      K: stem + form(
        'M28 6Q28 4 30 4H34Q36 4 36 6V10H40Q42 10 42 12V15Q42 17 40 17H36V24H28V17H24Q22 17 22 15V12Q22 10 24 10H28Z',
        'M33 5H36V10H34Z M33 14H42V17H36V23H33Z',
        'M31 8V12H27') + form(
        'M20 33L16 27Q13 20 21 19Q27 18 32 23Q37 18 43 19Q51 20 48 27L44 33Z',
        'M19 29H34Q43 29 43 19Q51 20 48 27L44 33H20Z',
        'M20 23Q22 22 25 23') + collar(31),
      Q: stem + form(
        'M19 34L12 14L25 24L32 10L39 24L52 14L45 34Z',
        'M18 29H36Q44 29 47 19L52 14L45 34H19Z',
        'M30 25L32 21') + collar(31) + ball(12,14,4) + ball(32,9,4.5) + ball(52,14,4),
      B: stem + ball(32,10,4.5) + form(
        'M23 34Q12 24 32 12Q52 24 41 34Z',
        'M38 17Q42 29 24 31L23 34H41Q49 26 38 17Z',
        'M24 26Q25 23 28 21') + line(white ? ink : edge,'M41 19L33 27',3.7) + collar(32),
      N: form(
        'M18 49Q19 41 29 34L28 30L19 36Q16 38 13 35L10 31Q9 29 11 26L21 15L20 8Q20 5 23 6L31 11Q48 12 51 33Q52 40 50 49Z',
        'M30 12Q47 12 51 33Q52 40 50 49H36Q44 38 40 27Q38 18 30 12Z M11 33L28 26Q34 25 32 31Q30 36 24 39L28 30L18 37Z',
        'M15 28L23 19M23 44L33 35') + line(ink,'M32 12Q46 21 42 36',3) +
        line(ink,'M26 32L30 29',3) + line(edge,'M36 18L39 23',2.5),
      R: form(
        'M20 28H44Q43 40 48 49H16Q21 40 20 28Z',
        'M20 28H44Q43 40 48 49H35Q38 41 37 36L20 35Z',
        'M25 38L24 44') + form(
        'M15 15Q15 13 17 13H23V20H28V13H36V20H41V13H47Q49 13 49 15V26L44 31H20L15 26Z',
        'M15 25H40Q45 25 45 20V13H49V26L44 31H20Z',
        'M19 17V22'),
      P: form(
        'M24 35Q24 41 18 48H46Q40 41 40 35Z',
        'M24 35H40Q40 41 46 48H32Q35 45 34 41L23 40Z',
        'M27 42L26 45') + form(
        'M32 15A11 11 0 1 1 32 37A11 11 0 1 1 32 15Z',
        'M35 16Q43 19 43 26Q43 37 32 37Q25 37 22 31Q39 33 35 16Z',
        'M26 24Q27 21 30 20') + collar(34)
    };
    for (const [code, shape] of Object.entries(shapes)) {
      const base = code === 'P' ? '<g transform="translate(4 0) scale(.875 1)">'+foot+'</g>' : foot;
      pieces.set(white ? code : code.toLowerCase(),
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round">'+
        '<ellipse cx="32" cy="58" rx="23" ry="4.5" fill="#15233d" opacity=".16"/>'+shape+base+'</svg>');
    }
  }
  return code => pieces.get(code) || '';
})();
