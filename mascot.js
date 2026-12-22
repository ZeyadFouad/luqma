/* Luqma's mascot: a retro rubber-hose pomegranate.
   Mascot.defs()            shared SVG defs (halftone, hand-inked wobble). Insert once per page.
   Mascot.head(face, opts)  just the pomegranate, viewBox 0 0 200 200
   Mascot.body(pose, face)  the whole character, viewBox -40 0 280 290
   Mascot.frame(t)          the 3-second welcome animation at time t (seconds), viewBox 0 0 360 520
   Faces: { look, lookY, lid, closeL, closeR, closed: 'happy'|'down', brows: 'worry'|'up'|'fierce',
            mouth: 'grin'|'big'|'smirk'|'o'|'yum'|'flat'|'frown'|'wobble', sweat, zz, drool, headband } */
(function () {
  const K = '#2B1B1E', CR = '#FFF6E8', LIMB = '#8E1A2E', SHOE = '#6E1022';
  const RED = '#C92B41', DK = '#7F0C21', CROWN = '#741026', PINK = '#F57D93', OW = 4.5;
  let UID = 0;
  const U = (shapes, fill = CR) => `<g fill="${K}" stroke="${K}" stroke-width="${OW * 2}" stroke-linejoin="round" stroke-linecap="round">${shapes}</g><g fill="${fill}">${shapes}</g>`;
  const O = (shape, fill = CR, ow = OW) => `<g fill="${fill}" stroke="${K}" stroke-width="${ow}" stroke-linejoin="round">${shape}</g>`;
  const L = (d, w = 3, c = K) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const saus = (x, y, a, len, w) => `<rect x="${-w / 2}" y="${-len}" width="${w}" height="${len + w / 2}" rx="${w / 2}" transform="translate(${x} ${y}) rotate(${a})"/>`;
  // gloves get a cel-shade: light from the top left, so a darker cream crescent sits on the lower right of each part
  const SH = '#E8D0AE', SH2 = '#D9BC94';
  const shadeIn = (shapes, dx = -3.4, dy = -3.4, c = SH) => { const id = 'gs' + (++UID); return `<clipPath id="${id}">${shapes}</clipPath><g clip-path="url(#${id})"><g fill="${c}">${shapes}</g><g fill="${CR}" transform="translate(${dx} ${dy})">${shapes}</g></g>`; };
  // one glove part with its own outline and shading (fill, shade, then the line on top so it stays crisp)
  const OS = (shape, ow = 3.2, dx, dy) => `<g fill="${CR}">${shape}</g>${shadeIn(shape, dx, dy)}<g fill="none" stroke="${K}" stroke-width="${ow}" stroke-linejoin="round">${shape}</g>`;
  const CUFF = O(`<path d="M-12 -2 L-15 15 Q0 21 15 15 L12 -2 Z"/>`) + L('M-6 3 L-7 13M0 3 L0 14M6 3 L7 13', 2.4);
  const PALM = `<path d="M-15 -4 C-16 -18 -11 -24 0 -24 C11 -24 16 -18 15 -4 C14 4 8 7 0 7 C-8 7 -14 4 -15 -4 Z"/>`;
  // palm side of the hand. e = how far the index and middle fingers are out: 0 = a fist, 1 = a peace sign.
  // The ring finger stays curled on the palm and the thumb lies across it.
  // Palm toward us (his left hand, so the thumb is on our right). Index and middle fingers rise out of the top of
  // a squarish palm; the ring finger is folded down at the top left; the thumb comes from low on the right side and
  // folds diagonally up across it. e: 0 = fist (fingers folded too), 1 = peace sign.
  const palmHand = e => {
    const D = Math.PI / 180, aM = -2 - 9 * e, aI = 2 + 11 * e, lM = 6 + 27 * e, lI = 6 + 25 * e;
    const PALMP = `<rect x="-14" y="-21" width="28" height="27" rx="9"/>`;
    const mid = saus(-1.5, -16, aM, lM, 9.6), idx = saus(8, -15.5, aI, lI, 9.6);
    const ring = `<rect x="-15" y="-24" width="11.5" height="14" rx="5.75"/>`;
    const th = `<rect x="-12" y="-7" width="29" height="9.6" rx="4.8" transform="rotate(27 14 -2)"/>`;
    const tx = 8 + Math.sin(aI * D) * lI * .8, ty = -15.5 - Math.cos(aI * D) * lI * .8;
    return OS('<path d="M-10.5 3 L-13 13 Q0 17 13 13 L10.5 3 Z"/>') + L('M-5 6 L-5.6 12M0 6 L0 13M5 6 L5.6 12', 1.6)   // cuff
      + OS(mid) + cast(idx, mid, 2, 1) + OS(idx)                                                        // middle behind, index in front
      + OS(PALMP, 3.6) + cast(th, PALMP, 1.6, 2.2)
      + OS(ring) + cast(th, ring, 1.6, 2.2) + OS(th)                                                    // ring finger folded, thumb across it
      + (e > .5 ? `<ellipse cx="${tx - 2}" cy="${ty}" rx="1.6" ry="3" fill="#fff" opacity=".9" transform="rotate(${aI} ${tx - 2} ${ty})"/>` : '');
  };
  // relaxed hands hanging at his sides, drawn fingers-down (no rotating a fist upside down). +x is the way he faces:
  // the thumb sits on that side. Back = back of the hand with the glove seams; palm = palm side, thumb over the front.
  const SEAM = '#B8936C';                                                   // stitching: softer than the ink
  // a cast shadow: shape offset onto the surface below it, clipped to that surface
  const cast = (shape, onto, dx = 2.2, dy = 2.2) => { const id = 'gc' + (++UID); return `<clipPath id="${id}">${onto}</clipPath><g clip-path="url(#${id})" fill="${SH2}" opacity=".9" transform="translate(${dx} ${dy})">${shape}</g>`; };
  // Hanging hands, drawn fingers-down (wrist at 0,0, thumb on the +x side, which is the way he faces).
  // Proportions of a real cartoon glove: three long fingers held together, as wide as the palm, and a thumb.
  const HO = 3.2;                                                                     // a lighter line than the body
  const UL = shapes => `<g fill="${K}" stroke="${K}" stroke-width="${HO * 2}" stroke-linejoin="round">${shapes}</g><g fill="${CR}">${shapes}</g>`;
  const OL = shape => `<g fill="${CR}">${shape}</g>${shadeIn(shape, -2.6, -2.6)}<g fill="none" stroke="${K}" stroke-width="${HO}" stroke-linejoin="round">${shape}</g>`;
  const HPALM = `<rect x="-12.5" y="-1" width="25" height="18" rx="7"/>`;
  const HFING = saus(-8.2, 12, 183, 16, 8.6) + saus(0, 13, 180, 19, 8.8) + saus(8.2, 12, 177, 17, 8.6);
  const HSPLIT = L('M-4.1 31 L-4.1 17M4.1 31.5 L4.1 17', 1.8);
  const HCUFF = OL('<path d="M-10.5 1 L10.5 1 L12.5 -8 Q0 -10.5 -12.5 -8 Z"/>') + L('M-5 -1 L-5.6 -7M0 -1 L0 -8M5 -1 L5.6 -7', 1.6);
  const HTHUMB = saus(11, 5, 158, 15, 8.4);
  const hangBack = OL(HTHUMB) + UL(HPALM + HFING) + shadeIn(HPALM + HFING, -2.6, -2.6) + HSPLIT
    + L('M-5 3 L-4.7 11M0 2.5 L0 11.5M5 3 L4.7 11', 1.6, SEAM) + HCUFF;                   // back: seams, thumb tucked behind
  const hangPalm = UL(HPALM + HFING) + shadeIn(HPALM + HFING, -2.6, -2.6) + HSPLIT
    + cast(HTHUMB, HPALM + HFING, 1.8, 1.8) + OL(HTHUMB) + HCUFF;                         // palm: thumb lies in front
  // ---- gloves, drawn like classic rubber-hose gloves: slender rounded fingers with gaps, a small palm, a rolled cuff.
  // Local frame: wrist at (0,0), fingers toward -y, the arm toward +y.
  const GO = 3.4;                                                                      // glove outline
  const fmt = n => +n.toFixed(2);
  // one finger: from its base along angle a (deg, 0 = up, + = toward +x), bending sideways by `bend`, tapering a little
  function fingerD(bx, by, a, len, w, bend = 0, open = false) {
    const r = a * Math.PI / 180, dx = Math.sin(r), dy = -Math.cos(r), nx = -dy, ny = dx;
    const P = [[bx, by], [bx + dx * len / 2 + nx * bend, by + dy * len / 2 + ny * bend], [bx + dx * len, by + dy * len]];
    const B = t => [0, 1].map(i => (1 - t) * (1 - t) * P[0][i] + 2 * (1 - t) * t * P[1][i] + t * t * P[2][i]);
    const T = t => { const v = [0, 1].map(i => 2 * (1 - t) * (P[1][i] - P[0][i]) + 2 * t * (P[2][i] - P[1][i])), m = Math.hypot(...v); return [v[0] / m, v[1] / m]; };
    const L = [], R = [], n = 10;
    for (let i = 0; i <= n; i++) { const t = i / n, b = B(t), tg = T(t), hw = w * (1 - .12 * t) / 2; L.push([b[0] + tg[1] * hw, b[1] - tg[0] * hw]); R.push([b[0] - tg[1] * hw, b[1] + tg[0] * hw]); }
    const rt = w * .88 / 2;
    return `<path d="M${L.map(p => p.map(fmt).join(' ')).join(' L')} A${fmt(rt)} ${fmt(rt)} 0 0 1 ${R[n].map(fmt).join(' ')} L${R.slice().reverse().map(p => p.map(fmt).join(' ')).join(' L')}${open ? '' : ' Z'}"/>`;
  }
  const GU = shapes => `<g fill="${K}" stroke="${K}" stroke-width="${GO * 2}" stroke-linejoin="round">${shapes}</g><g fill="${CR}">${shapes}</g>${shadeIn(shapes, -2.4, -2.4)}`;
  const GS = shape => `<g fill="${CR}">${shape}</g>${shadeIn(shape, -2.2, -2.2)}<g fill="none" stroke="${K}" stroke-width="${GO}" stroke-linejoin="round">${shape}</g>`;
  const GCUFF = GS('<path d="M-9 0 L9 0 L11.5 8.5 Q0 11.5 -11.5 8.5 Z"/>') + L('M-4.5 2.5 L-5 7.5M0 2.5 L0 8.5M4.5 2.5 L5 7.5', 1.5);
  const GPALM = '<path d="M-10.5 -2 C-11.5 -8 -11 -14 -6 -17 L6 -17 C11 -14 11.5 -8 10.5 -2 C9.5 1.5 6 2.5 0 2.5 C-6 2.5 -9.5 1.5 -10.5 -2 Z"/>';
  // palm toward us (his left hand: the thumb is on our right). e: 0 = fist, 1 = peace sign
  const peaceHand = e => {
    const mid = fingerD(-3.6, -13.5, -10 * e, 5 + 20 * e, 9.4, 1.4 * e), idx = fingerD(4.6, -13.5, 12 * e, 5 + 18 * e, 9.4, -1.2 * e);
    const ring = '<path d="M-11 -12.5 C-12 -18.5 -9 -21.5 -6 -21.5 C-3 -21.5 -1 -18.5 -1.5 -13.5 C-2 -9.5 -10.5 -8.5 -11 -12.5 Z"/>';
    const thumb = fingerD(11.5, -3.5, -64, 17, 9, -3.2, true);
    return GU(GPALM + mid + idx) + cast(thumb, GPALM + ring, 1.4, 1.8) + GS(ring) + GS(thumb) + PCUFF
      + (e > .5 ? `<ellipse cx="${fmt(4.2 + 19 * e * Math.sin(12 * e * Math.PI / 180) - 1.6)}" cy="${fmt(-13.5 - 19 * e * .9)}" rx="1.4" ry="2.8" fill="#fff" transform="rotate(12 ${fmt(4.2 + 2.5)} ${fmt(-15 - 17)})"/>` : '');
  };
  // a loose fist seen from the side, fingers curled toward +x (the front), thumb resting on top. Used swinging and on the hip.
  const FBACK = '<path d="M-9.5 -1 C-11.5 -7 -11.5 -14 -7.5 -18.5 C-4 -22 2 -22.5 5 -20 L5 -2 C2 1.5 -6 1.5 -9.5 -1 Z"/>';
  const FROWS = '<rect x="-1" y="-21" width="15.5" height="7.4" rx="3.7"/><rect x="-1" y="-14.6" width="15.8" height="7.2" rx="3.6"/><rect x="-1" y="-8.4" width="14" height="7.2" rx="3.6"/>';
  const fistSide = GU(FBACK + FROWS) + L('M6 -14.2 L14 -14.2M6 -8 L12.5 -8', 1.7) + cast(fingerD(-2, -12.5, 76, 11, 7, -1), FROWS, 1.4, 1.6) + GS(fingerD(-2, -12.5, 76, 11, 7, -1, true)) + GCUFF;
  // a relaxed open hand (palm toward us), fingers slightly apart and curling: waving, presenting
  const openHand = GU(GPALM + fingerD(-6.5, -15, -16, 17, 7.6, 2) + fingerD(0, -17, -2, 20, 7.8, 1) + fingerD(6.5, -15, 13, 17, 7.6, -1.5) + fingerD(10, -5, 58, 14, 7.6, -3))
    + L('M-3.2 -16 L-3.6 -20M3.3 -16 L3.8 -20', 1.6) + GCUFF;
  // ---- puffy retro gloves (as in the reference mascots): big rounded back of the hand, curled fingertips, a rolled cuff
  const PCUFF = GS('<path d="M-10.5 -1 C-12.5 3 -12.5 8 -10 10.5 L10 10.5 C12.5 8 12.5 3 10.5 -1 Z"/>') + L('M-8.5 5 Q0 7.5 8.5 5', 1.6);
  // a loose fist from the back: the fingers' curled tips are the bumps along the top (fingers-up frame), thumb on +x
  const FB = '<path d="M-12.5 -2 C-14.5 -9 -14 -17 -10 -21 L10 -21 C14 -17 14.5 -9 12.5 -2 C10 2 -10 2 -12.5 -2 Z"/>'
    + '<ellipse cx="-8" cy="-21" rx="5.4" ry="5.6"/><ellipse cx="0" cy="-22.5" rx="5.6" ry="5.8"/><ellipse cx="8" cy="-21" rx="5.4" ry="5.6"/><ellipse cx="12.5" cy="-11" rx="5" ry="7.5" transform="rotate(-12 12.5 -11)"/>';
  const fistBack2 = GU(FB) + L('M-4 -20.5 L-4 -16.5M4 -20.5 L4 -16.5', 1.7)
    + L('M-10.5 -19.5 Q-8 -16.5 -5.5 -19.5M-2.5 -21 Q0 -18 2.5 -21M5.5 -19.5 Q8 -16.5 10.5 -19.5', 1.6)       // curled fingertips
    + L('M10.4 -16.5 Q8.6 -11 10.6 -5.5', 1.7) + PCUFF;                                                          // thumb crease
  // ---- gloves modelled on classic retro mascot gloves ----
  // HANG: a relaxed glove hanging down (wrist at 0,0, hand toward +y). A bell-shaped back of the hand whose lower
  // edge is four rounded fingertips (the outermost is the thumb), finger splits running up from the notches, a rolled cuff.
  const RCUFF = y => GS(`<rect x="-9.5" y="${y - 7}" width="19" height="8.5" rx="4.25"/>`);
  const HB = '<path d="M-8 1 C-18 3 -21.5 12 -20.5 21 L20.5 21 C21.5 12 18 3 8 1 Z"/>'
    + '<ellipse cx="-14.6" cy="22" rx="5.8" ry="5.8"/><ellipse cx="-4.9" cy="24.2" rx="5.4" ry="6"/><ellipse cx="4.9" cy="24.4" rx="5.4" ry="6"/><ellipse cx="14.6" cy="22.4" rx="5.8" ry="5.8"/>';
  const HANG = GU(HB) + L('M-9.7 27 Q-10.1 21 -9.4 15.5M0 29.4 Q0.3 22.5 0 16M9.7 27.4 Q10.1 21.5 9.4 16', 2.3) + L('M-6 6 Q0 3.6 6 6', 2) + RCUFF(1.5);
  const peace3 = e => {
    const mid = fingerD(-4.2, -12, -9 * e, 5 + 21 * e, 10.6, 1.2 * e), idx = fingerD(5.2, -12, 11 * e, 5 + 19 * e, 10.6, -1 * e);
    const palm = '<path d="M-12.5 -13 C-15.5 -6 -15.5 4 -10 9 C-5 12.5 5 12.5 10 9 C15.5 4 15.5 -6 12.5 -13 C9 -17 -9 -17 -12.5 -13 Z"/>';
    const fold = '<ellipse cx="8.6" cy="-9.5" rx="5.6" ry="5.2"/><ellipse cx="9.6" cy="-0.5" rx="5" ry="4.6"/>';
    const thumb = fingerD(-14, -4, 86, 17.5, 9.6, 1.2, true);
    return GU(palm + mid + idx) + L('M0.5 -13 L0.5 -18.5', 2) + GS(fold) + cast(thumb, palm + fold, 1.2, 2) + GS(thumb) + RCUFF(15.5);
  };
  // ---- mitten hands: a rounded mitten, a thumb, a rolled cuff. Fingers-up frame: wrist at (0,0), hand toward -y.
  const MCUFF = GS('<rect x="-10" y="0" width="20" height="8.5" rx="4.25"/>');
  const MIT = '<path d="M-11.5 -1 C-14 -9 -13 -21 -3.5 -25.5 C6.5 -29.5 13.5 -21 13 -11 C12.5 -3.5 9 1.5 0.5 2 C-6 2.3 -10.5 1.5 -11.5 -1 Z"/>';
  const MTH = '<ellipse cx="-12.5" cy="-11.5" rx="5.2" ry="8.4" transform="rotate(-26 -12.5 -11.5)"/>';
  const mitten = GU(MIT + MTH) + L('M-9.4 -17.5 Q-7.6 -11.5 -9.2 -5.5', 2) + MCUFF;
  // closed mitten with the thumb popping up: e 0 = tucked, 1 = thumbs up
  const mitUp = e => {
    const body = '<path d="M-13 -3 C-15 -10 -13.5 -19 -4 -20.5 L8 -20.5 C13.5 -19.5 15 -13.5 14.5 -8 C14 -2 10 1.5 0.5 2 C-6 2.3 -12 0.5 -13 -3 Z"/>';
    const th = fingerD(-5, -15.5, -6 - 8 * e, 5 + 10 * e, 10.6, 1.6 * e);
    return GU(body + th) + L('M3.5 -19 Q11 -14 5 -7', 2) + MCUFF;
  };
  // ---- fist gloves with fingers (fingers-up frame: wrist at 0,0, hand toward -y). The three fingers are curled and
  // stacked on the front (+x side faces the viewer's left after mirroring); the thumb either rests on them or points up.
  const FPALM = '<path d="M-9 1 C-11.5 -6 -11.5 -17 -7 -21.5 C-3 -25 6 -25 10 -21 C13 -17 13 -6 10.5 0 C7 3 -6 3.5 -9 1 Z"/>';
  const FROW = (y, w, h) => `<rect x="${-16.5}" y="${y}" width="${w}" height="${h}" rx="${h / 2}"/>`;
  const FINGERS = FROW(-23, 21, 8.4) + FROW(-15.4, 22, 8.2) + FROW(-8, 20, 8);
  const FLINES = L('M-16 -15 Q-10 -14.2 -5 -15.2M-16 -7.6 Q-10 -6.9 -5.5 -7.8', 2.1);
  const thumbF = e => { const th = fingerD(5, -17, -14 + 6 * (1 - e), 6 + 12 * e, 10.6, -2.2 * e);
    return GU(FPALM + FINGERS + th) + FLINES + L(`M1.5 -19 Q0.5 ${-21 - 3 * e} 2 ${-24 - 3 * e}`, 2) + MCUFF; };
  const fistF = thumbF(0);                                                         // the same hand with the thumb tucked: a fist
  // ---- chunky thumbs-up gloves (the style of the earlier badge, refined): a rounded fist, a big thumb, three
  // curled fingers stacked on the side (each its own shape, so they read as fingers), and a flared cuff with stitching.
  // Fingers-up frame: wrist at (0,0), hand toward -y. e: 0 = thumb tucked (a fist), 1 = thumb up.
  const TCUFF = GS('<path d="M-11.5 -1 L-14 13 Q0 18 14 13 L11.5 -1 Z"/>') + L('M-6 3 L-7 12M0 3 L0 13.5M6 3 L7 12', 1.8);
  const tup = e => {
    const palm = '<rect x="-14" y="-24" width="27" height="29" rx="11.5"/>';
    const th = fingerD(-6.5, -19, -4 - 4 * (1 - e), 5 + 17 * e, 12.4, 1.2 * e);
    const rows = ['<rect x="0.5" y="-25" width="18.5" height="10.2" rx="5.1"/>', '<rect x="1" y="-16" width="19" height="10" rx="5"/>', '<rect x="0.5" y="-7.2" width="17" height="9.8" rx="4.9"/>'];
    return GU(palm + th) + L('M-1.5 -20 Q-3 -14 -1.2 -8', 2) + rows.map(r => cast(r, palm, 1.4, 1.4) + GS(r)).join('') + TCUFF;
  };
  // ---- the badge glove family (the thumbs-up from the retro badge, kept exactly) and fists drawn the same way
  const BPALM = '<rect x="-15" y="-24" width="30" height="30" rx="12"/>';
  const BROWS = O('<rect x="0" y="-24" width="19" height="10" rx="5"/><rect x="0" y="-15" width="20" height="10" rx="5"/><rect x="0" y="-6" width="18" height="10" rx="5"/>');
  const badgeUpE = e => CUFF + U(BPALM + saus(-7, -20, -4, 4 + 18 * e, 12)) + BROWS;
  const badgeUp = badgeUpE(1), badgeFistP = badgeUpE(0);
  // A: the same fist with the thumb folded down across the top finger
  const badgeFistA = CUFF + U(BPALM) + BROWS + O('<rect x="-14" y="-27" width="25" height="10.5" rx="5.25" transform="rotate(-6 -2 -22)"/>');
  // B: the back of the same fist: four knuckles along the top, thumb tucked on the side
  const badgeFistB = CUFF + U('<rect x="-13.5" y="-22" width="27" height="28" rx="11"/><circle cx="-9.6" cy="-21.4" r="4.8"/><circle cx="-3.2" cy="-22.8" r="5"/><circle cx="3.2" cy="-22.8" r="5"/><circle cx="9.6" cy="-21.4" r="4.8"/><ellipse cx="-13.6" cy="-7" rx="4.6" ry="7.4" transform="rotate(-10 -13.6 -7)"/>')
    + L('M-6.4 -25.2 L-6.4 -20.5M0 -26.6 L0 -21.5M6.4 -25.2 L6.4 -20.5', 2) + L('M-11.2 -12.5 Q-12.6 -7.5 -10.8 -2.5', 2) + L('M-4.5 -4 L-4.2 -13M1.5 -3.5 L1.5 -14M7.5 -4 L7.2 -13', 1.8, '#B8936C');   // knuckles, thumb, glove seams
  // C: relaxed and open, fingers together, drawn the same chunky way
  // an open relaxed hand, palm toward us: a small palm, three fingers about as long as the palm, held slightly apart
  // with rounded tips, and a thumb that stands away from them
  const OPALM = '<path d="M-12 1 C-13.5 -6 -13.5 -14 -11 -19 L11 -19 C13.5 -14 13.5 -6 12 1 C9 4 -9 4 -12 1 Z"/>';
  const badgeOpen = `<g transform="translate(0 2) scale(.86 .9)">${CUFF}</g>` + U(OPALM + fingerD(-7.4, -15, -10, 17, 8.2, .8) + fingerD(0, -16, -1, 19, 8.4, .3) + fingerD(7.4, -15, 8, 16, 8.2, -.6) + fingerD(-11, -5, -58, 13, 8.4, 1.2));
  const GOLD = '#E9B23A', GLOW = '#FFD36B';
  // GRIP: a fist really closed around a bar that runs across it (fingers-up frame, the bar at y = -15).
  // The back of the hand sits behind the bar; the three fingers wrap over the front of the bar, knuckles on top and
  // fingertips tucked underneath; the thumb comes round from the side and presses on the fingers.
  const GRIP = U('<rect x="-13" y="-25" width="26" height="29" rx="10"/>')
    + O('<rect x="-12.6" y="-28" width="8.8" height="23" rx="4.4"/><rect x="-4.4" y="-29.5" width="8.8" height="24" rx="4.4"/><rect x="3.8" y="-28" width="8.8" height="22" rx="4.4"/>')
    + L('M-11 -12 Q-8.2 -9.8 -5.4 -12M-2.8 -13 Q0 -10.6 2.8 -13M5.4 -12 Q8.2 -9.8 11 -12', 1.8)
    + O(fingerD(-14.5, -1.5, 52, 15, 9.4, -2.4)) + CUFF;
  const DBELL = `<rect x="-38" y="-17.8" width="76" height="5.6" rx="2.8" fill="#A7ADB8" stroke="${K}" stroke-width="3"/>` + [-1, 1].map(g => `<rect x="${g > 0 ? 22 : -32}" y="-31" width="10" height="32" rx="3.5" fill="#3B4150" stroke="${K}" stroke-width="3.4"/><rect x="${g > 0 ? 32 : -39}" y="-25" width="7" height="20" rx="2.6" fill="#3B4150" stroke="${K}" stroke-width="3.2"/>`).join('') + `<rect x="24" y="-27" width="2.6" height="14" rx="1.3" fill="#fff" opacity=".35"/>`;
  const LHANDLE = `<rect x="-19" y="-17.4" width="38" height="4.8" rx="2.4" fill="${GOLD}" stroke="${K}" stroke-width="2.6"/>`;
  const grip = (x, y, r, obj = '') => `<g transform="translate(${fx(x)} ${fx(y)}) rotate(${fx(r)}) scale(1.05)">${obj}${GRIP}</g>`;   // obj is drawn in the hand's frame, behind the fingers
  const GLOVE = {
    GRIP, badgeUp, badgeFistA, badgeFistB, badgeFistP, badgeOpen,
    tup1: tup(1), tup0: tup(0), fistF, thumbF: thumbF(1), thumbF0: thumbF(0), mitten, mitUp: mitUp(1), mitFist: mitUp(0), HANG, peace3: peace3(1), fist3: peace3(0), hangBack, hangPalm, fistBack2, peace2: peaceHand(1), fist2: peaceHand(0), fistSide, openHand,
    fist: palmHand(0), peace: palmHand(1),
    open: CUFF + U(PALM + saus(-9, -18, -16, 20, 11) + saus(0, -20, 0, 23, 11.5) + saus(9, -18, 16, 20, 11) + saus(-13, -6, -62, 15, 11)) + L('M-4.8 -32 L-4.4 -21M4.8 -32 L4.4 -21', 2.6),
    // back of the fist: knuckle row on top, the three glove seams, thumb tucked in on one side
    fistBack: CUFF + U(`<ellipse cx="-14.5" cy="-8" rx="6.5" ry="9.5" transform="rotate(-14 -14.5 -8)"/><rect x="-16" y="-23" width="32" height="29" rx="12"/><circle cx="-9.5" cy="-21" r="7"/><circle cx="0" cy="-23" r="7.2"/><circle cx="9.5" cy="-21" r="7"/>`)
      + L('M-4.8 -27.5 L-4.8 -22M4.8 -27.5 L4.8 -22', 2.4) + L('M-12.4 -15 Q-15.5 -8 -12.2 -1.5', 2.2) + L('M-5.5 -1 L-5 -12M1 0 L1 -13.5M7.5 -1 L7 -12', 2.6),
    thumb: CUFF + U(`<rect x="-15" y="-24" width="30" height="30" rx="12"/>` + saus(-7, -20, -4, 22, 12)) + O(`<rect x="0" y="-24" width="19" height="10" rx="5"/><rect x="0" y="-15" width="20" height="10" rx="5"/><rect x="0" y="-6" width="18" height="10" rx="5"/>`)
  };
  // shoe points right; (x, y) is where the leg meets the sock. tilt > 0 lifts the heel
  const SHOEP = `<path d="M-11 8 C-11 1 -4 -1 3 1 C9 -7 31 -6 36 8 C39 18 33 27 22 27 L-11 27 C-19 27 -20 17 -16 12 C-14 9 -12 8 -11 8 Z"/>`;
  const shoe = (x, y, dir = 1, tilt = 0, shade = 0) => `<g transform="translate(${x} ${y}) scale(${dir} 1) rotate(${tilt})">${O(SHOEP, SHOE)}${L('M-15 21 L34 21', 3.4, CR)}<ellipse cx="23" cy="6" rx="7" ry="3.6" fill="#fff" opacity=".5" transform="rotate(-18 23 6)"/>${O(`<rect x="-10" y="-5" width="20" height="9" rx="4.5"/>`)}${shade ? `<g fill="#1A0A0E" opacity="${shade}">${SHOEP}</g>` : ''}</g>`;
  const hose = (d, w = 13, c = LIMB) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w + 2 * OW}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ahose = d => hose(d, 12);                                      // arms a touch thinner than legs
  const hand = (x, y, type, rot = 0, s = 1, flip = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s * flip} ${s})">${GLOVE[type] || type}</g>`;
  // a leg from the hip to the ankle, with a soft knee bend
  const leg = (hx, ax, ay, bend = 0) => hose(`M${hx} 184 C${hx + bend} ${206} ${ax - bend * .3} ${ay - 16} ${ax} ${ay}`);

  const BODY = 'M100 42C150 42 176 76 176 116C176 160 143 190 100 190C57 190 24 160 24 116C24 76 50 42 100 42Z', CROWNP = 'M76 50L78 20L90 32L100 12L110 32L122 20L124 50Z';
  function eyes(f) {
    let e = ''; const look = f.look ?? 5;
    [[86, 'L'], [114, 'R']].forEach(([cx, side]) => {
      const cl = f['close' + side] || f.closed;
      e += `<ellipse cx="${cx}" cy="98" rx="15" ry="21" fill="#fff" stroke="${K}" stroke-width="4.5"/>`;
      if (cl) { e += L(`M${cx - 11} ${cl === 'down' ? 100 : 104}q11 ${cl === 'happy' ? -13 : 9} 22 0`, 5); return; }
      const px = cx + look, py = 102 + (f.lookY || 0);
      e += `<ellipse cx="${px}" cy="${py}" rx="9.5" ry="13.5" fill="${K}"/><path d="M${px} ${py - 13} A9.5 13.5 0 0 1 ${px + 9.5} ${py} L${px + 2} ${py - 1}z" fill="#fff"/>`;
      if (f.lid) e += `<path d="M${cx - 16} ${98 - f.lid}h32v-30h-32z" fill="${RED}"/>` + L(`M${cx - 15} ${98 - f.lid + 1}q15 4 30 0`, 4.5);
    });
    if (f.brows === 'worry') e += L('M72 72 L92 66M128 72 L108 66', 5);
    if (f.brows === 'up') e += L('M74 66 Q86 58 96 64M104 64 Q114 58 126 66', 5);
    if (f.brows === 'fierce') e += L('M72 66 L94 74M128 66 L106 74', 5.5);
    return e;
  }
  const MOUTH = {
    grin: `<path d="M84 130q16 22 32 0q-16 6-32 0z" fill="${K}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M93 140q7 6 14 0q-7-5-14 0z" fill="${PINK}"/>`,
    big: `<path d="M80 128q20 32 40 0q-20 6-40 0z" fill="${K}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M90 142q10 10 20 0q-10-6-20 0z" fill="${PINK}"/>`,
    smirk: L('M88 134q14 10 26-4', 5) + L('M111 128l6 2', 4),
    o: `<ellipse cx="100" cy="137" rx="8" ry="10" fill="${K}"/><ellipse cx="100" cy="142" rx="5" ry="4" fill="${PINK}"/>`,
    yum: L('M86 130q14 16 28 0', 5) + `<path d="M104 136q6 12 12 2" fill="${PINK}" stroke="${K}" stroke-width="3.5"/>`,
    flat: L('M92 136q8 4 16 0', 5), frown: L('M88 140q12-12 24 0', 5), wobble: L('M86 138q4-4 7 0t7 0t7 0t7 0', 4.5)
  };
  // the colour fills sit a few pixels off the black outlines, like old two-colour printing
  // a nightcap that really sits on the head: the brim wraps round the body's own curve from side to side, the cloth
  // rises over the crown and flops to the right, with a pompom hanging at the tip
  const CAPP = 'M33 80 C36 40 66 14 104 10 C146 6 186 26 203 72 C205 79 203 84 199 84 C190 66 180 60 164 62 L167 80 Q100 48 33 80Z';
  const NIGHTCAP = `<clipPath id="mCap"><path d="${CAPP}"/></clipPath><path d="${CAPP}" fill="#3D56B8"/>`
    + `<g clip-path="url(#mCap)"><path d="M60 88 C58 50 72 26 96 4M96 78 C92 48 104 26 124 2M130 76 C128 50 138 32 156 10M160 74 C164 56 172 46 190 30" fill="none" stroke="#F4D35E" stroke-width="7.5"/><path d="M30 84 C38 40 70 22 104 20 C70 30 48 52 44 90Z" fill="#fff" opacity=".14"/><path d="M203 84 C190 50 160 34 132 34 C160 44 172 56 176 74Z" fill="#1B2A6B" opacity=".28"/></g>`
    + `<path d="${CAPP}" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M31 72 Q100 38 169 72 C176 76 176 88 168 89 Q100 56 32 89 C24 88 24 76 31 72Z" fill="#F4EBDD" stroke="${K}" stroke-width="4.8" stroke-linejoin="round"/>`
    + `<path d="M48 74 l2 7M66 66.500 l1.500 7M85 62 l.7 7M104 61 l0 7M123 63 l-1 7M141 68.500 l-1.600 7M157 76 l-2.200 6.500" stroke="#CDBCA3" stroke-width="2.4" stroke-linecap="round"/>`
    + `<circle cx="200" cy="93" r="11" fill="#F4EBDD" stroke="${K}" stroke-width="4.5"/><path d="M194 90 q3 -4 7 -3" stroke="#CDBCA3" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
  function pom(f = {}, o = {}) {
    const id = 'mb' + (++UID), mp = o.misprint === false ? [0, 0] : (o.mp || [3, -2]), T = `translate(${mp[0]} ${mp[1]})`;
    return `<defs><clipPath id="${id}"><path d="${BODY}"/></clipPath></defs>
      ${f.cap ? '' : `<path d="${CROWNP}" fill="${CROWN}" transform="${T}"/><path d="${CROWNP}" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`}
      <g transform="${T}"><path d="${BODY}" fill="${DK}"/><g clip-path="url(#${id})"><rect width="200" height="200" fill="url(#mHt)"/><circle cx="90" cy="104" r="86" fill="${RED}"/><ellipse cx="58" cy="78" rx="16" ry="9" fill="#FFB2BE" transform="rotate(-35 58 78)"/><circle cx="48" cy="96" r="3.5" fill="#FFB2BE"/>${[[140, 70], [150, 150], [60, 160], [130, 176], [158, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${DK}"/>`).join('')}</g>
      <g transform="translate(${f.turn || 0} 0)"><ellipse cx="62" cy="128" rx="${10 - (f.turn || 0) * .25}" ry="6" fill="#FF7F96" opacity=".85"/><ellipse cx="140" cy="128" rx="10" ry="6" fill="#FF7F96" opacity=".85"/></g></g>
      <path d="${BODY}" fill="none" stroke="${K}" stroke-width="5.5"/>${f.cap ? '' : L('M84 44l1-14', 3, '#C9405A')}
      ${f.cap ? NIGHTCAP : ''}
      ${f.headband ? `<path d="M30 84 Q100 52 170 84 L168 100 Q100 70 32 100Z" fill="#fff" stroke="${K}" stroke-width="4.5"/>${L('M31 92 Q100 62 169 92', 5, '#2D3BD1')}` : ''}
      <g transform="translate(${f.turn || 0} 0)">${eyes(f)}${MOUTH[f.mouth || 'grin']}</g>
      ${f.sweat ? `<path d="M160 70 q8 14 0 18 q-8-4 0-18z" fill="#8FD3FF" stroke="${K}" stroke-width="3"/>` : ''}
      ${f.zz ? `<text x="160" y="60" font-family="Georgia,serif" font-weight="700" font-size="24" fill="${K}">z</text><text x="178" y="40" font-family="Georgia,serif" font-weight="700" font-size="17" fill="${K}">z</text>` : ''}
      ${f.drool ? `<path d="M110 142 q3 12 0 16 q-4-4 0-16z" fill="#BFE6FF" stroke="${K}" stroke-width="2.5"/>` : ''}`;
  }
  // poses. body spans x 24..176, y 42..190. hips at (88,186)/(112,186). feet: standing feet point outward,
  // walking feet both point the way he walks, and the back foot lifts at the heel.
  const STAND = [leg(88, 80, 244, -3), shoe(80, 244, -1), leg(112, 120, 244, 3), shoe(120, 244, 1)];
  const POSES = {
    stand: { back: [ahose('M30 132 C16 144 14 160 20 170'), hand(20, 170, 'badgeFistB', 194, 1.05), ahose('M170 132 C184 144 186 160 180 170'), hand(180, 170, 'badgeOpen', 166, 1.05)], legs: STAND, front: [] },
    wave: { back: [ahose('M30 132 C16 144 14 160 20 170'), hand(20, 170, 'fistF', 194)], legs: STAND, front: [ahose('M170 122 C188 108 196 92 196 78'), hand(196, 78, 'open', 10)] },
    walk: { back: [ahose('M32 132 C16 142 12 158 16 170'), hand(16, 170, 'fistBack', 176)], legs: [leg(88, 66, 238, -8), shoe(66, 238, 1, 24), leg(112, 140, 246, 8), shoe(140, 246, 1, -4)], front: [ahose('M170 122 C186 112 194 100 195 88'), hand(195, 88, 'peace', 8)] },
    thumbs: { back: [], legs: STAND, front: [ahose('M30 126 C14 128 6 118 6 104'), hand(6, 104, 'thumb', -6, 1, -1), ahose('M170 126 C186 128 194 118 194 104'), hand(194, 104, 'thumb', 6)] },
    cheer: { back: [], legs: [leg(88, 70, 244, -8), shoe(70, 244, -1), leg(112, 130, 244, 8), shoe(130, 244, 1)], front: [ahose('M30 120 C14 104 8 84 12 64'), hand(12, 62, 'open', -16, .92, -1), ahose('M170 120 C186 104 192 84 188 64'), hand(188, 62, 'open', 16, .92)] }
  };
  const inked = (s, on = true) => on ? `<g filter="url(#mInk)">${s}</g>` : s;
  function body(pose = 'wave', face = {}, o = {}) { const p = typeof pose === 'string' ? POSES[pose] : pose; const b = `translate(0 ${p.bob || 0}) rotate(${p.lean || 0} 100 184)`; return inked(`<g transform="${b}">${p.back.join('')}</g>${p.legs.join('')}<g transform="${b}">${pom(face, o)}${p.front.join('')}</g>`, o.inked !== false); }
  function head(face = {}, o = {}) { return inked(pom(face, o), o.inked !== false); }
  const defs = () => `<pattern id="mHtG" width="4.4" height="4.4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="4.4" height="4.4" fill="${CR}"/><circle cx="2.2" cy="2.2" r="1.1" fill="#C4A27C"/></pattern><pattern id="mHt" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="7" height="7" fill="${DK}"/><circle cx="3.5" cy="3.5" r="1.9" fill="#7C0E22"/></pattern>
    <filter id="mInk" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>`;

  /* ---------- the welcome animation ---------- */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), seg = (t, a, b) => clamp((t - a) / (b - a));
  const easeOut = x => 1 - Math.pow(1 - x, 3), back = x => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  // Walk cycle (Richard Williams' contact method: contact, down, passing, up).
  // u counts strides travelled (1 = two steps). Each foot is planted for 60% of the cycle and swings for 40%,
  // so both feet touch at each contact. While planted, a foot moves back exactly as fast as the body moves
  // forward, so it stays fixed on the ground and never slides.
  const STEP = 58;                                         // half a stride, in body units
  const eio = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  function footAt(w) {                                     // w: 0 = heel strike, .6 = toe off, 1 = next strike
    if (w < .6) { const r = STEP * .6 - (w / .6) * STEP * 1.2; return { r, lift: 0, tilt: w < .08 ? -14 * (1 - w / .08) : w > .45 ? 26 * ((w - .45) / .15) : 0 }; }
    const s = (w - .6) / .4, e = eio(s);
    return { r: -STEP * .6 + e * STEP * 1.2, lift: Math.sin(s * Math.PI) * 27, tilt: 26 * (1 - s) - 14 * Math.max(0, (s - .7) / .3) };
  }
  // a tilted shoe pivots on the ball of the foot (heel up) or on the heel (toe up), so that point stays on the ground
  function pivot(x, y, tilt) {
    if (!tilt) return [x, y];
    const a = tilt * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), [px, py] = tilt > 0 ? [28, 27] : [-14, 27];
    return [x + px - (px * c - py * sn), y + py - (px * sn + py * c)];
  }
  // one swinging arm. side -1 = left shoulder, 1 = right. th / thLag: swing in degrees, + = toward the walk
  function arm(sx, side, th, thLag) {
    const D = Math.PI / 180, r0 = side * 14.7 * D, a = r0 + th * D, al = r0 + thLag * D, L = 39;
    const hx = sx + L * Math.sin(al), hy = 132 + L * Math.cos(al);
    const c1x = sx + 15 * Math.sin(a) + side * 8, c1y = 132 + 15 * Math.cos(a), c2x = hx + side * 3 - 12 * Math.sin(al), c2y = hy - 12 * Math.cos(al);
    return [ahose(`M${sx} 132 C${c1x} ${c1y} ${c2x} ${c2y} ${hx} ${hy}`), hand(hx, hy, side < 0 ? 'badgeFistB' : 'badgeOpen', 180 - al / D, 1.05)];   // left: back of a fist, right: open hand, palm toward us
  }
  // stop: 0..1 blends from walking into the standing pose (the back foot steps in and turns out)
  const mixc = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  function walkPose(u, stop = 0) {
    const legs = [], STANDF = [{ x: 80, dir: -1 }, { x: 120, dir: 1 }], b = eio(clamp(stop));
    // body: lowest just after each contact (down), highest just after each passing (up)
    const bob = (1 - b) * 6 * Math.cos(Math.PI * 4 * (u - .1)), hipY = 184 + bob;
    const feet = [0, 1].map(i => {
      const w = ((u + i * .5) % 1 + 1) % 1, f = footAt(w), hx = i ? 103 : 97;
      let [x, y] = pivot(100 + f.r + (i ? 5 : -3), 244 - f.lift - (i ? 2 : 0), f.tilt), tilt = f.tilt, dir = 1;
      x += (STANDF[i].x - x) * b; y += (244 - y) * b; tilt *= 1 - b;
      if (b > 0 && b < 1 && f.lift > 0) y -= Math.sin(b * Math.PI) * 10;             // the swinging foot steps in
      if (STANDF[i].dir < 0) { const c = Math.cos(Math.PI * clamp((b - .3) / .55)); dir = c >= 0 ? Math.max(c, .55) : Math.min(c, -.55); }  // quick pivot, never edge-on          // the left foot turns out as it settles
      return { hx: hx + (i ? 9 : -9) * b, x, y, tilt, dir, far: i === 1 };
    });
    // far leg first and a shade darker, so the near and far legs read apart
    feet.sort((a, c) => (c.far ? 1 : 0) - (a.far ? 1 : 0)).forEach(f => {
      const bend = Math.max(0, 60 - (f.y - hipY)) * .55 + 5 * (1 - b);                 // knees bend forward as the leg shortens
      legs.push(hose(`M${f.hx} ${hipY} C${f.hx + bend} ${hipY + 22} ${f.x + bend * .4} ${f.y - 18} ${f.x} ${f.y}`, 13, f.far ? mixc('#741226', LIMB, b) : LIMB), shoe(f.x, f.y, f.dir, f.tilt, f.far ? .22 * (1 - b) : 0));
    });
    // arms: pendulums from the shoulders, each opposite its own leg. In this 3/4 view the left arm is the near one
    // (drawn over the body) and the right arm the far one (behind it). The hand trails the upper arm a little.
    const A = 1 - b, th = k => A * (28 * Math.cos(Math.PI * 2 * (u - k)) + 4);
    const arms = [arm(170, 1, th(0), th(.06)), arm(30, -1, -th(0) + 8 * A, -th(.06) + 8 * A)];
    return { legs, arms, bob };
  }
  // the right arm going from swinging down (k=0) to the peace sign up high (k=1)
  // an arm going from hanging (k = 0) out and up to a thumbs up beside the body (k = 1), like the badge pose.
  // side -1 = left, 1 = right. e: thumb out 0..1. Returns the arm (behind the body) and the hand (in front).
  function thumbsArm(side, k, e = 0, wig = 0, g = 'thumb', obj = '') {   // g: 'thumb' (open hand that closes into a thumbs up), 'open', 'fist'
    const m = x => 100 + side * (x - 100), q = (a, b, c) => (1 - k) * (1 - k) * a + 2 * (1 - k) * k * b + k * k * c, lp = (a, b) => a + (b - a) * k;
    const hx = m(q(180, 216, 192)), hy = q(170, 150, 104);
    const sy = lp(132, 126), c1 = [m(lp(184, 186)), lp(144, 128)], c2 = [m(lp(186, 194)), lp(160, 118)];
    const r = side * (166 - 160 * k) + wig * side;   // fingers-up frame: hanging (~166) to upright (~6)
    return { arm: ahose(`M${m(170)} ${sy} C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${hx} ${hy}`), hand: g === 'grip' ? grip(hx, hy, r, obj) : hand(hx, hy, g === 'open' ? 'badgeOpen' : side < 0 ? 'badgeFistB' : g === 'fist' ? 'badgeFistP' : k < .5 ? 'badgeOpen' : badgeUpE(clamp(e, 0, 1.1)), r, 1.05 + .06 * Math.sin(Math.PI * clamp(e)), g === 'open' && side < 0 ? -1 : 1) };
  }
  // the left arm moving from hanging (h = 0) to a fist on the hip (h = 1), elbow out to the side
  function hipArm(h) {
    const lp = (a, b) => a + (b - a) * h;
    const hx = lp(20, 28), hy = lp(170, 166), r = lp(194, 140);
    return { arm: ahose(`M30 132 C${lp(16, -8)} ${lp(144, 134)} ${lp(14, -12)} ${lp(160, 164)} ${hx} ${hy}`), hand: hand(hx, hy, 'badgeFistB', r, 1.05) };
  }
  // the right arm going up into a peace sign beside his face, like the classic mascot pose: the elbow drops out to
  // the side and the forearm comes up, so the hand sits by the head at eye level. k: 0 hanging .. 1 up (may
  // overshoot). e: fingers out 0..1. Returns the arm (drawn behind the body) and the hand (drawn in front of it).
  function peaceArm(k, e = 0, wig = 0) {
    const q = (a, b, c) => (1 - k) * (1 - k) * a + 2 * (1 - k) * k * b + k * k * c;
    const hx = q(180, 232, 190), hy = q(170, 150, 112);                                  // the wrist swings out, then in by the face
    const c1x = 184 + 34 * k, c1y = 144 + 14 * k, c2x = 186 + 26 * k, c2y = 160 - 20 * k, r = 166 - 162 * k + wig;   // elbow pokes out to the side
    return { arm: ahose(`M170 130 C${c1x} ${c1y} ${c2x} ${c2y} ${hx} ${hy}`), hand: hand(hx, hy, thumbF(clamp(e, 0, 1.1)), r, 1 + .06 * Math.sin(Math.PI * clamp(e))) };
  }
  // t in seconds, 0..3. Returns the SVG for one frame (viewBox 0 0 360 520)
  // ---------- props, in body coordinates ----------
  const dumbbell = (cx, cy, a) => `<g transform="translate(${fx(cx)} ${fx(cy)}) rotate(${fx(a)}) scale(1.3)"><rect x="-32" y="-2.8" width="64" height="5.6" rx="2.8" fill="#A7ADB8" stroke="${K}" stroke-width="3"/>`
    + [-1, 1].map(g => `<rect x="${g > 0 ? 19 : -27}" y="-13" width="8" height="26" rx="3" fill="#3B4150" stroke="${K}" stroke-width="3.4"/><rect x="${g > 0 ? 27 : -32}" y="-8.5" width="5" height="17" rx="2.2" fill="#3B4150" stroke="${K}" stroke-width="3.2"/>`).join('')
    + `<rect x="20.5" y="-10" width="2.4" height="12" rx="1.2" fill="#fff" opacity=".35"/></g>`;
  const pillow = (cx, cy, a) => `<g transform="translate(${fx(cx)} ${fx(cy)}) rotate(${fx(a)})"><path d="M-27 -15 Q0 -21 27 -15 Q33 0 27 15 Q0 21 -27 15 Q-33 0 -27 -15Z" fill="#F4EBDD" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/>${L('M-20 -9 Q-12 -4 -18 4M20 9 Q12 4 18 -4', 2.4, '#C9B8A0')}</g>`;
  // a Ramadan lantern (fanous); its ring is at (0,0) so it can hang from a hand or a string
  const lantern = (cx, cy, sc = 1, a = 0, glow = 1) => `<g transform="translate(${fx(cx)} ${fx(cy)}) rotate(${fx(a)}) scale(${sc})">`
    + `<circle cx="0" cy="34" r="${fx(20 + 5 * glow)}" fill="#FFE9A8" opacity="${fx(.16 * glow)}"/><circle cx="0" cy="34" r="${fx(13 + 3 * glow)}" fill="#FFE9A8" opacity="${fx(.16 * glow)}"/>`
    + `<circle cx="0" cy="3" r="3.6" fill="none" stroke="${K}" stroke-width="2.8"/>`
    + `<path d="M-11 17 Q0 2 11 17Z" fill="${GOLD}" stroke="${K}" stroke-width="3.2" stroke-linejoin="round"/>`
    + `<rect x="-14" y="15" width="28" height="5.5" rx="2.5" fill="${GOLD}" stroke="${K}" stroke-width="3"/>`
    + `<path d="M-12 20.5 L12 20.5 L15.5 46 L-15.5 46Z" fill="${GLOW}" stroke="${K}" stroke-width="3.2" stroke-linejoin="round"/>`
    + `<path d="M0 26 q5.5 7 0 12 q-5.5 -5 0 -12z" fill="#FF8A3D"/>`
    + L('M-4.5 20.5 L-5.5 46M4.5 20.5 L5.5 46', 2.2)
    + `<path d="M-15.5 46 L15.5 46 L10 54 L-10 54Z" fill="${GOLD}" stroke="${K}" stroke-width="3.2" stroke-linejoin="round"/><circle cx="0" cy="58" r="3" fill="${GOLD}" stroke="${K}" stroke-width="2.4"/></g>`;
  // a crescent moon, opening to the upper right
  function crescent(cx, cy, R, rot = -25, fill = '#F4D35E') {
    const d = R * .62, r2 = R * .86, ix = (d * d + R * R - r2 * r2) / (2 * d), iy = Math.sqrt(Math.max(0, R * R - ix * ix));
    return `<path transform="translate(${fx(cx)} ${fx(cy)}) rotate(${rot})" d="M${fx(ix)} ${fx(-iy)} A${R} ${R} 0 1 0 ${fx(ix)} ${fx(iy)} A${fx(r2)} ${fx(r2)} 0 1 1 ${fx(ix)} ${fx(-iy)}Z" fill="${fill}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
  }
  const star4 = (x, y, s, c = '#F2B33D', sw = 3) => `<path transform="translate(${fx(x)} ${fx(y)}) scale(${fx(s)})" d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4Z" fill="${c}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  // Ramadan garland across the top of a width w: a sagging string with flags and hanging lanterns. drop: 0..1 how far it has fallen in
  function garland(w, drop = 1, sway = 0, compact = false) {
    const y0 = compact ? 3 : -60 + 70 * drop, sag = compact ? 11 : 34, P = t => [w * t, y0 + 4 * sag * t * (1 - t)], cols = [GOLD, '#1FA38A', RED, '#F4EBDD'];
    let out = `<path d="M0 ${fx(y0)} Q${w / 2} ${fx(y0 + 2 * sag)} ${w} ${fx(y0)}" fill="none" stroke="${K}" stroke-width="2.6"/>`;
    const nf = compact ? 22 : 14;
    for (let i = 1; i < nf; i++) { const t = i / nf, [x, y] = P(t), [x2, y2] = P(t + .035), a = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
      out += `<path transform="translate(${fx(x)} ${fx(y)}) rotate(${fx(a + sway * Math.sin(i))}) scale(${compact ? .72 : 1})" d="M-7 0 L7 0 L0 16Z" fill="${cols[i % 4]}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/>`; }
    (compact ? [[.07, 8], [.93, 10]] : [[.22, 26], [.5, 44], [.78, 30]]).forEach(([t, len], i) => { const [x, y] = P(t); out += `<path d="M${fx(x)} ${fx(y)} L${fx(x)} ${fx(y + len)}" stroke="${K}" stroke-width="${compact ? 1.6 : 2}"/>` + lantern(x, y + len - 2, compact ? .4 : .55, sway * (i - 1) * 1.4); });
    return out;
  }
  const fx = n => +(+n).toFixed(2);
  // an arm curling a dumbbell: phi 0 = hanging, 150 = curled up; up 0..1 presses it straight overhead
  function curlArm(phi, up = 0) {
    const D = Math.PI / 180, lp = (a, b) => a + (b - a) * up, ph = lp(phi, 180) * D;
    const E = [lp(182, 180), lp(166, 80)], R = lp(30, 52), H = [E[0] + R * Math.sin(ph), E[1] + R * Math.cos(ph)];
    const S = [170, 130], C = [2 * E[0] - (S[0] + H[0]) / 2, 2 * E[1] - (S[1] + H[1]) / 2];
    const G = [H[0] + 15.5 * Math.sin(ph), H[1] + 15.5 * Math.cos(ph)];   // the middle of the fist, where the bar goes through
    return { arm: ahose(`M${S[0]} ${S[1]} Q${fx(C[0])} ${fx(C[1])} ${fx(H[0])} ${fx(H[1])}`), front: [grip(H[0], H[1], 180 - ph / D, DBELL)] };   // the bar goes through the closed fist
  }

  // ---------- the welcome scenes ----------
  // how big he stands in the welcome, scaled about the middle of the ground; walks and jumps cover more of it to match
  const SIZE = .8;
  // shared walk-in: returns where he is and his walking pose until he stops
  function walkIn(t, walkEnd, pace = 1, carry) {
    const D = 230 / SIZE, v = D / (walkEnd - .35 + .35 * .5);
    const dist = t < walkEnd - .35 ? v * t : v * (walkEnd - .35) + v * .35 * (() => { const s = seg(t, walkEnd - .35, walkEnd); return s - s * s / 2; })();
    const u = (dist - D + 230) / 1.15 / (STEP * 2) * pace + .06, st = seg(t, walkEnd - .14, walkEnd + .22), wp = walkPose(u, st), s = seg(t, walkEnd + .05, walkEnd + .35);
    return { x: 80 - D + dist, wp, st, sq: 1 - Math.sin(s * Math.PI) * .06, lean: 4 * (1 - eio(st)) - 5 * Math.sin(s * Math.PI) * (1 - s * .3) };
  }
  const SCENES = {
    // morning: walks in, stops, one thumbs up and a wink
    morning(t) {
      const stopEnd = 1.7, W = walkIn(t, 1.35);
      let pose, sq = W.sq;
      if (t < stopEnd) pose = { back: [...W.wp.arms[1], ...W.wp.arms[0]], legs: W.wp.legs, front: [], bob: W.wp.bob, lean: W.lean };
      else {
        const k = back(seg(t, 1.78, 2.06)) - .09 * Math.sin(Math.PI * seg(t, stopEnd, 1.84)), e = back(seg(t, 1.98, 2.18)), wt = seg(t, 2.24, 2.7);
        sq = 1 + .035 * Math.sin(Math.PI * seg(t, 2.0, 2.22));
        const R1 = thumbsArm(1, clamp(k, -.12, 1.08), e, 6 * Math.sin(wt * Math.PI * 4) * (1 - wt));
        pose = { back: [...W.wp.arms[1], R1.arm], legs: W.wp.legs, front: [R1.hand], bob: -2.5 * Math.sin(Math.PI * seg(t, 1.98, 2.24)), lean: -2.5 * eio(seg(t, 1.8, 2.1)) };
      }
      const face = t < stopEnd ? { look: 5, mouth: 'grin', turn: 12 * (1 - eio(seg(t, 1.3, stopEnd))) } : t < 2.02 ? { look: -2, lookY: -2, mouth: 'o' } : { look: 4, closeR: t < 2.1 ? 'down' : 'happy', mouth: 'smirk' };
      return { x: W.x, pose, face, sq, rays: seg(t, 1.4, 1.95), sparks: [[252, 122, seg(t, 2.1, 2.45)], [236, 92, seg(t, 2.18, 2.5) * .6]] };
    },
    // gym: drops in wearing a sweatband, curls a dumbbell twice, presses it overhead
    gym(t) {
      const x = 80, fall = t < .42 ? -650 * Math.pow(1 - seg(t, 0, .42), 2) : 0;
      let sq = 1 - .13 * Math.sin(Math.PI * seg(t, .42, .64)) + .04 * Math.sin(Math.PI * seg(t, 2.0, 2.24));
      const rep = t < .7 ? 0 : t < 1.25 ? Math.sin(Math.PI * seg(t, .7, 1.25)) : t < 1.8 ? Math.sin(Math.PI * seg(t, 1.25, 1.8)) : 0;
      const up = back(seg(t, 1.86, 2.16)), C = curlArm(150 * eio(rep), clamp(up, 0, 1.06)), H = walkPose(0, 1), hip = hipArm(back(seg(t, .3, .7)));
      const effort = rep > .55 && up <= 0;
      const face = { headband: 1, look: up > 0 ? 3 : -3, lookY: -2, brows: up > 0 ? 'up' : 'fierce', mouth: up > 0 ? 'big' : effort ? 'flat' : 'grin', sweat: t > 1.05 ? 1 : 0,
        closeL: effort ? 'happy' : '', closeR: up > .5 ? (t < 2.22 ? 'down' : 'happy') : effort ? 'happy' : '' };
      return { x, dy: fall, pose: { back: [hip.arm, C.arm], legs: STAND, front: [hip.hand, ...C.front], bob: -3 * Math.sin(Math.PI * seg(t, 2.0, 2.24)) }, face, sq, rays: seg(t, .2, .7),
        sparks: [[244, 52, seg(t, 2.12, 2.42)], [270, 82, seg(t, 2.2, 2.5) * .6]] };
    },
    // plain: pops up, looks around, blinks, a little ta-da
    plain(t) {
      const x = 80, rise = t < .5 ? 330 * (1 - back(seg(t, 0, .5))) + 320 * Math.pow(1 - seg(t, 0, .4), 2) : 0, sq = 1 - .1 * Math.sin(Math.PI * seg(t, .46, .66)) + .05 * Math.sin(Math.PI * seg(t, 1.72, 2.0));
      const k = .5 * back(seg(t, 1.7, 2.05)), wv = 7 * Math.sin(seg(t, 2.05, 2.8) * Math.PI * 4) * (1 - seg(t, 2.05, 2.8)), Lr = thumbsArm(-1, k, 0, wv, 'open'), Rr = thumbsArm(1, k, 0, wv, 'open');
      const face = { look: t > .7 && t < 1.0 ? -7 : t > 1.0 && t < 1.32 ? 7 : 2, mouth: t > 1.7 ? 'big' : 'grin', closed: t > 1.42 && t < 1.52 ? 'down' : '', closeL: t > 2.1 ? '' : '', brows: t > 1.7 ? 'up' : '' };
      return { x, dy: rise, pose: { back: [Lr.arm, Rr.arm], legs: STAND, front: [Lr.hand, Rr.hand], bob: -6 * Math.sin(Math.PI * seg(t, 1.72, 2.02)) }, face, sq, rays: seg(t, 1.6, 2.1),
        sparks: [[-34, 118, seg(t, 2.0, 2.3) * .8], [236, 118, seg(t, 2.05, 2.35) * .8]] };
    },
    // bedtime: shuffles in with a nightcap and a pillow, yawns and stretches, dozes off
    bed(t) {
      const stopEnd = 1.85, W = walkIn(t, 1.5), hold = [ahose('M30 132 C10 146 12 170 32 174'), pillow(38, 158, -14), hand(32, 174, 'badgeFistB', 120, 1.05)];
      let pose, sq = W.sq;
      if (t < stopEnd) pose = { back: [hold[0], W.wp.arms[0][0]], legs: W.wp.legs, front: [W.wp.arms[0][1], hold[1], hold[2]], bob: W.wp.bob * .6, lean: W.lean * .6 };
      else {
        const y = Math.sin(Math.PI * seg(t, 1.9, 2.5)), R1 = thumbsArm(1, .85 * y, 0, 0, 'open');
        sq = 1 + .05 * y;
        pose = { back: [hold[0], R1.arm], legs: W.wp.legs, front: [hold[1], hold[2], R1.hand], bob: -3 * y, lean: 3 * eio(seg(t, 2.5, 2.9)) };
      }
      const yawn = t > 1.9 && t < 2.5, face = { cap: 1, look: 2, lookY: 2, mouth: yawn ? 'o' : 'flat', closed: 'down', turn: t < stopEnd ? 8 * (1 - eio(seg(t, 1.5, stopEnd))) : 0 };
      return { x: W.x, pose, face, sq, rays: 0, night: 1 };
    },
    // Ramadan: lanterns drop in on a garland, he walks in carrying a lantern, lifts it up, the crescent rises
    ramadan(t) {
      const stopEnd = 1.7, W = walkIn(t, 1.35), sw = Math.sin(t * 5.2) * 10 * (1 - seg(t, 2.4, 3) * .6);
      const carry = k => { const R1 = thumbsArm(1, k, 0, 0, 'grip', LHANDLE); const m = R1.hand.match(/translate\(([-\d.]+) ([-\d.]+)\) rotate\(([-\d.]+)\)/), r = +m[3] * Math.PI / 180;
        return { arm: R1.arm, hand: R1.hand, at: [+m[1] + 15.75 * Math.sin(r), +m[2] - 15.75 * Math.cos(r)] }; };   // the lantern hangs from its handle, inside the closed fist
      let pose, sq = W.sq, c;
      if (t < stopEnd) { c = carry(.32); pose = { back: [...W.wp.arms[1], c.arm], legs: W.wp.legs, front: [lantern(c.at[0], c.at[1] - 3, .9, sw), c.hand], bob: W.wp.bob, lean: W.lean }; }
      else {                                                       // holds the lantern out to the side, hanging free
        c = carry(clamp(.32 + .32 * back(seg(t, 1.76, 2.1)), 0, 1.04)); sq = 1 + .03 * Math.sin(Math.PI * seg(t, 1.95, 2.2));
        pose = { back: [...W.wp.arms[1], c.arm], legs: W.wp.legs, front: [lantern(c.at[0], c.at[1] - 3, .9, sw, 1 + .6 * seg(t, 2.0, 2.4)), c.hand], bob: 0, lean: -2 * eio(seg(t, 1.8, 2.1)) };
      }
      const face = t < stopEnd ? { look: 5, mouth: 'grin', turn: 12 * (1 - eio(seg(t, 1.3, stopEnd))) } : { look: 5, lookY: -3, closeR: t > 2.05 && t < 2.13 ? 'down' : t > 2.13 ? 'happy' : '', mouth: 'big' };
      return { x: W.x, pose, face, sq, rays: 0, night: 1, ramadan: 1 };
    },
  };
  // ---------- backdrops: quiet, misty landscapes in few colours, so he is the only cartoon in the picture ----------
  // Four layers (sky, sun, clouds, land), each drawn once and moved as a whole.
  // v = the visible area in drawing units { x, y, w, h }, so everything reaches the real edges of any screen. He stands at y = 360.
  const VIEW = { x: 0, y: 0, w: 360, h: 520 };
  const lin = (id, c, y0, y1) => `<linearGradient id="${id}" ${y0 == null ? 'x1="0" y1="0" x2="0" y2="1"' : `gradientUnits="userSpaceOnUse" x1="0" y1="${fx(y0)}" x2="0" y2="${fx(y1)}"`}>${c.map(([o, k, a]) => `<stop offset="${o}" stop-color="${k}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
  const rad = (id, c) => `<radialGradient id="${id}">${c.map(([o, k, a]) => `<stop offset="${o}" stop-color="${k}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
  const full = (v, f) => `<rect x="${fx(v.x - 40)}" y="${fx(v.y - 40)}" width="${fx(v.w + 80)}" height="${fx(v.h + 80)}" fill="${f}"/>`;
  const glow = (x, y, r, id) => `<circle cx="${fx(x)}" cy="${fx(y)}" r="${r}" fill="url(#${id})"/>`;
  const rnd = (i, s) => { const q = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return q - Math.floor(q); };
  // a line of hills. sharp 0 = rolling, 1 = mountains; calm keeps it level under his feet; fades from c into haze below its crest
  function ridge(id, y, amp, c, haze, s, sharp = 0, calm = 0, deep = 120) {
    let d = '', step = sharp ? 11 : 16;
    for (let x = -700; x <= 1070; x += step) {
      const a = Math.sin(x / 83 + s) * .55 + Math.sin(x / 47 + s * 2.3) * .3 + Math.sin(x / 139 + s * .7) * .5;
      const p = Math.abs(((x / 116 + s * .37) % 1 + 1) % 1 - .5) * 2, q = Math.abs(((x / 47 + s * .61) % 1 + 1) % 1 - .5) * 2, m = (p * .75 + q * .3 - .5) * 1.7;
      const k = calm ? 1 - Math.exp(-Math.pow((x - 180) / 130, 2)) * calm : 1;
      d += `${d ? 'L' : 'M'}${x} ${fx(y - amp * (a * (1 - sharp) + m * sharp) * k)}`;
    }
    return `<defs>${lin(id, [[0, c], [1, haze]], y - amp, y + deep)}</defs><path d="${d}V1300H-700Z" fill="url(#${id})"/>`;
  }
  const mist = (id, y, h, c, a) => `<defs>${lin(id, [[0, c, 0], [.5, c, a], [1, c, 0]], y, y + h)}</defs><rect x="-700" y="${y}" width="1770" height="${h}" fill="url(#${id})"/>`;
  // long flat clouds
  const strat = (x, y, w, c, op) => `<g transform="translate(${fx(x)} ${fx(y)})" fill="${c}" opacity="${op}"><rect x="${-w / 2}" y="0" width="${w}" height="7" rx="3.500"/><rect x="${-w * .28}" y="-9" width="${w * .5}" height="7" rx="3.500"/><rect x="${-w * .1}" y="9" width="${w * .62}" height="6" rx="3"/></g>`;
  const cypress = (x, y, h, c) => `<path d="M${x} ${y + 4} C${fx(x - h * .15)} ${y} ${fx(x - h * .13)} ${fx(y - h * .5)} ${x} ${fx(y - h)} C${fx(x + h * .13)} ${fx(y - h * .5)} ${fx(x + h * .15)} ${y} ${x} ${y + 4}Z" fill="${c}"/>`;
  const pine = (x, y, h, c) => `<path d="M${x} ${fx(y - h)} L${fx(x + h * .13)} ${fx(y - h * .62)} H${fx(x + h * .07)} L${fx(x + h * .2)} ${fx(y - h * .3)} H${fx(x + h * .1)} L${fx(x + h * .27)} ${y + 6} H${fx(x - h * .27)} L${fx(x - h * .1)} ${fx(y - h * .3)} H${fx(x - h * .2)} L${fx(x - h * .07)} ${fx(y - h * .62)} H${fx(x - h * .13)}Z" fill="${c}"/>`;
  // a branch of slim leaves with pomegranates hanging from it, in flat tones: frames the lower corners
  function branch(x, y, sc, rot, c, c2, f) {
    const P = t => [t * 190, -38 * Math.sin(t * 2.6)];
    let o = `<path d="M-20 6 Q70 -58 190 -20" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    for (let i = 0; i < 9; i++) { const t = .06 + i * .112, [a, b] = P(t); for (const s of [-1, 1]) o += `<path transform="translate(${fx(a)} ${fx(b)}) rotate(${fx(-8 + t * 34 + s * (46 - i * 2))})" d="M0 0 C12 -11 34 -11 ${fx(50 - i * 1.5)} 0 C34 9 12 9 0 0Z" fill="${(i + (s > 0)) % 3 ? c : c2}"/>`; }
    if (f) o += [[62, -8, 17], [128, 0, 14]].map(([a, b, r]) => `<path d="M${a} ${b - r - 16} V${b - r}" stroke="${c}" stroke-width="3"/><circle cx="${a}" cy="${b}" r="${r}" fill="${f}"/><path d="M${a - 5} ${b + r - 2} l-3 9 l5 -3 l3 5 l3 -5 l5 3 l-3 -9z" fill="${f}"/>`).join('');
    return `<g transform="translate(${fx(x)} ${fx(y)}) rotate(${rot}) scale(${sc})">${o}</g>`;
  }
  // thin tall grass along the bottom edge
  const reeds = (v, c, h, s, n = 64) => { const b = v.y + v.h + 8, w = v.w + 60; return `<path d="${Array.from({ length: n }, (_, i) => { const x = v.x - 30 + (i + rnd(i, s)) * w / n, e = Math.min(1, Math.abs(x - 180) / 170), g = h * (.3 + .7 * e * e) * (.55 + .45 * rnd(i, s + 1)), l = (rnd(i, s + 2) - .5) * 34; return `M${fx(x - 2.2)} ${fx(b)} Q${fx(x + l * .2)} ${fx(b - g * .6)} ${fx(x + l)} ${fx(b - g)} Q${fx(x + l * .4 + 2)} ${fx(b - g * .5)} ${fx(x + 2.2)} ${fx(b)}Z`; }).join('')}" fill="${c}"/>`; };
  const stars = (v, n, s, top) => Array.from({ length: n }, (_, i) => `<circle cx="${fx(v.x + rnd(i, s) * v.w)}" cy="${fx(v.y + rnd(i, s + 3) * (top - v.y))}" r="${fx(.5 + rnd(i, s + 5) * 1.1)}" fill="#F4EBDD" opacity="${fx(.25 + rnd(i, s + 7) * .6)}"/>`).join('');
  // light lying on water
  const glints = (cx, y, h, w, c) => Array.from({ length: 11 }, (_, i) => { const t = i / 10, q = w * (.35 + .65 * t) * (.4 + .6 * rnd(i, 4)); return `<rect x="${fx(cx - q / 2 + (rnd(i, 8) - .5) * 18)}" y="${fx(y + h * t)}" width="${fx(q)}" height="${fx(1.6 + t * 1.8)}" rx="1.500" fill="${c}" opacity="${fx(.6 - t * .38)}"/>`; }).join('');
  // a mosque skyline: domes with crescents, minarets, small lit windows
  function mosque(x, y, sc, c, lit) {
    const fin = (a, b) => `<path d="M${a} ${b} v-9" stroke="${c}" stroke-width="1.800"/>`;
    const dome = (a, b, r) => `<path d="M${a - r} ${b} C${a - r * 1.15} ${b - r * .8} ${a - r * .3} ${b - r * 1.05} ${a} ${b - r * 1.5} C${a + r * .3} ${b - r * 1.05} ${a + r * 1.15} ${b - r * .8} ${a + r} ${b}Z" fill="${c}"/>` + fin(a, b - r * 1.45);
    const min = (a, h) => `<path d="M${a - 5} 0 V${-h} H${a + 5} V0Z M${a - 8} ${-h * .72} h16 v5 h-16z M${a - 7} ${-h} h14 l-7 -20z" fill="${c}"/>` + fin(a, -h - 18) + `<rect x="${a - 1.4}" y="${-h * .9}" width="2.800" height="7" rx="1.400" fill="${lit}"/>`;
    return `<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-58" y="-42" width="116" height="60" fill="${c}"/>${dome(0, -41, 30)}${dome(-42, -41, 13)}${dome(42, -41, 13)}${min(-72, 104)}${min(72, 104)}<rect x="-80" y="-14" width="160" height="40" fill="${c}"/>${[-35, -17, 1, 19, 37].map(a => `<path d="M${a - 2.6} -20 v-7 q2.600 -5 5.200 0 v7z" fill="${lit}" opacity=".85"/>`).join('')}</g>`;
  }
  // the hills of the three landscapes: [far .. near] crest colours and the haze each one fades into
  const LANDS = {
    morning: { l: { sky: [[0, '#E9B08F'], [.34, '#F3CDA8'], [.6, '#FBE6C9']], sun: '#FFF3DC', c: ['#E7B192', '#D9947F', '#C27570', '#9A5160', '#743A50', '#532841', '#371A31'], z: ['#F5D3B2', '#EDBB9C', '#DA9A88', '#A35A66', '#7E4156', '#5C2D46', '#371A31'], leaf: '#2A1327', leaf2: '#3F1D36', fruit: '#A23244', cl: '#FFF1DF' },
      d: { sky: [[0, '#171A3A'], [.34, '#3E2C54'], [.6, '#8A4B60']], sun: '#E9A27C', c: ['#6E415F', '#583455', '#452A4B', '#33213F', '#281A34', '#1E142A', '#150E20'], z: ['#94566A', '#6E415F', '#553353', '#3A2546', '#2D1E3A', '#22172F', '#150E20'], leaf: '#0E0917', leaf2: '#1C1229', fruit: '#7C2739', cl: '#B4748A' } },
    plain: { l: { sky: [[0, '#9DBFC4'], [.34, '#C3D8D6'], [.6, '#EAEFE2']], sun: '#FFFDF0', c: ['#AFC8C6', '#8DB0AE', '#6B9592', '#47756F', '#325C57', '#224641', '#15302E'], z: ['#D3E1DA', '#B7CFC9', '#92B4AE', '#507F78', '#396660', '#284E49', '#15302E'], leaf: '#0E2423', leaf2: '#1D3D3A', fruit: '#A93446', cl: '#FFFFFF' },
      d: { sky: [[0, '#0F1C30'], [.34, '#1B3447'], [.6, '#37606A']], sun: '#CFE3DC', c: ['#33596A', '#294B5A', '#213E4B', '#1A323D', '#152832', '#101F28', '#0B171E'], z: ['#47717C', '#365E6B', '#2B4E5B', '#1E3944', '#182E38', '#12232D', '#0B171E'], leaf: '#070F14', leaf2: '#11232B', fruit: '#7C2739', cl: '#6E95A0' } },
    eve: { l: { sky: [[0, '#4E4470'], [.32, '#A8637C'], [.58, '#EFA57E']], sun: '#FFDDAE', c: ['#C97B7E', '#A9607A', '#874C70', '#613860', '#4A2B50', '#361F3E', '#24152C'], z: ['#F0AC88', '#CF8080', '#A05B77', '#6D3F67', '#533058', '#3E2446', '#24152C'], leaf: '#190E20', leaf2: '#2E1A36', fruit: '#8E2B42', cl: '#F9C3A4' },
      d: { sky: [[0, '#14142F'], [.32, '#3A2650'], [.58, '#8E475C']], sun: '#EFA27A', c: ['#6B3B5B', '#542F50', '#412645', '#301D38', '#25172D', '#1B1123', '#130C19'], z: ['#914F62', '#6B3B5B', '#502E4E', '#37213F', '#2B1B34', '#201529', '#130C19'], leaf: '#0C0711', leaf2: '#1A1022', fruit: '#75243A', cl: '#A8677A' } }
  };
  function landscape(name, v, D, sharp, sunAt, tree) {
    const P = LANDS[name][D ? 'd' : 'l'], b = v.y + v.h, H = b - 360, [sx, sy, sr] = sunAt, tr = (y, k, c) => [-96, -52, 8, 34, 52, 318, 344, 424, 470].map((x, i) => tree(x, y + 4, k * (.7 + rnd(i, k) * .6), c)).join('');
    return { sky: `<defs>${lin('qs', P.sky)}</defs>${full(v, 'url(#qs)')}`, rays: null,
      sun: `<defs>${rad('qg', [[0, P.sun, .75], [.45, P.sun, .28], [1, P.sun, 0]])}</defs>${glow(sx, sy, sr * 2.6, 'qg')}<circle cx="${sx}" cy="${sy}" r="${sr}" fill="${P.sun}" opacity="${D ? .8 : .95}"/>`,
      clouds: strat(60, v.y + v.h * .17, 150, P.cl, D ? .16 : .42) + strat(318, v.y + v.h * .24, 120, P.cl, D ? .13 : .34) + strat(210, v.y + v.h * .1, 90, P.cl, D ? .1 : .26),
      land: ridge('q0', 236, 34, P.c[0], P.z[0], 1.3, sharp, 0, 110) + ridge('q1', 272, 28, P.c[1], P.z[1], 4.1, sharp * .8, 0, 90) + mist('qa', 262, 60, P.z[0], .5)
        + ridge('q2', 312, 18, P.c[2], P.z[2], 2.2, 0, 0, 60) + tr(312, 38, P.c[2]) + mist('qb', 306, 56, P.z[1], .5)
        + ridge('q3', 350, 13, P.c[3], P.z[3], 5.4, 0, .95, 90) + tr(352, 62, P.c[3])
        + ridge('q4', 360 + H * .26, 20, P.c[4], P.z[4], 3.1, 0, 0, 90) + mist('qc', 360 + H * .2, H * .3, P.z[3], .3)
        + ridge('q5', 360 + H * .52, 22, P.c[5], P.z[5], .4, 0, 0, 90) + ridge('q6', 360 + H * .82, 16, P.c[6], P.z[6], 2.7, 0, 0, 80)
        + reeds(v, P.leaf2, H * .42, 2) + branch(v.x - 24, b - H * .3, H / 250, 16, P.leaf, P.leaf2, P.fruit) + `<g transform="translate(360 0) scale(-1 1)">${branch(v.x - 30, b - H * .1, H / 230, -6, P.leaf, P.leaf2, P.fruit)}</g>` + reeds(v, P.leaf, H * .26, 9, 80) };
  }
  const BACK = {
    morning: (v, o) => landscape('morning', v, o.dark, .55, [180, 206, 112], cypress),
    plain: (v, o) => o.eve ? landscape('eve', v, o.dark, .3, [180, 262, 104], cypress) : landscape('plain', v, o.dark, 1, [262, v.y + v.h * .22, 34], pine),
    // a dark training room: one ring of light, a rack in the shadows, a polished floor
    gym(v) {
      const b = v.y + v.h, H = b - 360, bar = (y, w) => `<path d="M-70 ${y} H430" stroke="#39406A" stroke-width="4"/>${[-1, 1].map(s => [0, 1, 2].map(i => `<rect x="${180 + s * (128 + i * 15) - 6}" y="${y - w + i * 7}" width="11" height="${(w - i * 7) * 2}" rx="4" fill="${['#2B315A', '#262B50', '#212646'][i]}"/><rect x="${180 + s * (128 + i * 15) - 6}" y="${y - w + i * 7}" width="2.400" height="${(w - i * 7) * 2}" rx="1.200" fill="#4C5488" opacity=".7"/>`).join('')).join('')}`;
      const kb = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="1" rx="22" ry="4" fill="#000" opacity=".4"/><path d="M-9 -20 C-11 -36 11 -36 9 -20" fill="none" stroke="#3A416C" stroke-width="5"/><path d="M-12 -21 C-24 -10 -18 0 -11 0 H11 C18 0 24 -10 12 -21Z" fill="#2C325B"/><path d="M12 -19 C20 -11 17 -4 12 -2" stroke="#FF9C86" stroke-width="1.800" fill="none" opacity=".6"/></g>`;
      return { sky: `<defs>${lin('qs', [[0, '#0D1024'], [.5, '#1A1F3F'], [.7, '#262B52']])}${rad('qg', [[0, '#FF6F6B', .5], [.5, '#D9455B', .2], [1, '#D9455B', 0]])}${lin('qc', [[0, '#FFE1D0', .16], [1, '#FFE1D0', 0]], v.y, 360)}</defs>${full(v, 'url(#qs)')}`
          + Array.from({ length: 23 }, (_, i) => `<path d="M${-700 + i * 80} ${fx(v.y - 40)} V350" stroke="#0A0D1E" stroke-width="2" opacity=".5"/>`).join(''), rays: null,
        sun: glow(180, 220, 250, 'qg') + `<circle cx="180" cy="220" r="132" fill="none" stroke="#FF7F74" stroke-width="13" opacity=".22"/><circle cx="180" cy="220" r="132" fill="none" stroke="#FFD2C2" stroke-width="4.500"/>`,
        clouds: '',
        land: `<path d="M110 ${fx(v.y - 40)} L-20 350 H380 L250 ${fx(v.y - 40)}Z" fill="url(#qc)"/><path d="M-6 350 V96M366 350 V96" stroke="#2B315A" stroke-width="9"/><path d="M-9 350 V96M363 350 V96" stroke="#4C5488" stroke-width="2" opacity=".7"/>${bar(150, 40)}${bar(262, 34)}`
          + `<defs>${lin('q0', [[0, '#1C2145'], [.35, '#12162F'], [1, '#0A0C1B']], 340, b)}${rad('q1', [[0, '#FF8A7C', .34], [1, '#FF8A7C', 0]])}</defs><rect x="-700" y="340" width="1770" height="1000" fill="url(#q0)"/><path d="M-700 340 H1070" stroke="#59629C" stroke-width="1.600" opacity=".7"/>`
          + `<ellipse cx="180" cy="${fx(360 + H * .2)}" rx="190" ry="${fx(H * .34)}" fill="url(#q1)"/><ellipse cx="180" cy="${fx(360 + H * .42)}" rx="118" ry="${fx(H * .2)}" fill="none" stroke="#FFB9A8" stroke-width="3" opacity=".16"/>`
          + [.12, .3, .56, .92].map(t => `<path d="M-700 ${fx(360 + H * t)} H1070" stroke="#3A427A" stroke-width="1.300" opacity=".5"/>`).join('') + Array.from({ length: 19 }, (_, i) => `<path d="M${180 + (i - 9) * 46} 340 L${180 + (i - 9) * 150} ${fx(b + 20)}" stroke="#3A427A" stroke-width="1.300" opacity=".42"/>`).join('')
          + kb(26, 366, .95) + kb(338, 368, 1.1) + `<g transform="translate(180 ${fx(360 + H * .72)}) scale(${fx(H / 226)})"><ellipse cy="30" rx="150" ry="9" fill="#000" opacity=".45"/><path d="M-190 6 H190" stroke="#7E88BE" stroke-width="5"/><path d="M-190 4.500 H190" stroke="#C5CBEA" stroke-width="1.400" opacity=".7"/>${[-1, 1].map(s => `<rect x="${s * 118 - 9}" y="-26" width="18" height="64" rx="6" fill="#B02C43"/><rect x="${s * 118 - 9}" y="-26" width="4" height="64" rx="2" fill="#F0808A" opacity=".55"/><rect x="${s * 138 - 7}" y="-18" width="14" height="48" rx="5" fill="#333A68"/><rect x="${s * 138 - 7}" y="-18" width="3" height="48" rx="1.500" fill="#69729F" opacity=".7"/><rect x="${s * 153 - 4}" y="-2" width="8" height="16" rx="3" fill="#7E88BE"/>`).join('')}</g>` };
    },
    // night over a lake: a large quiet moon, a few lit windows across the water
    bed(v) {
      const b = v.y + v.h, H = b - 360, my = v.y + v.h * .2, town = Array.from({ length: 40 }, (_, i) => { const x = -300 + i * 24, w = 15 + rnd(i, 2) * 12, h = 12 + rnd(i, 6) * 34 * (1 - Math.min(.75, Math.abs(x - 180) / 700)); return `<rect x="${fx(x)}" y="${fx(306 - h)}" width="${fx(w)}" height="${fx(h + 14)}" fill="#1B2150"/>${rnd(i, 9) > .5 ? `<rect x="${fx(x + w * .35)}" y="${fx(306 - h * .7)}" width="2.600" height="3.600" fill="#F6CF8A" opacity=".9"/>` : ''}${rnd(i, 12) > .72 ? `<rect x="${fx(x + w * .65)}" y="${fx(306 - h * .4)}" width="2.600" height="3.600" fill="#F6CF8A" opacity=".6"/>` : ''}`; }).join('');
      return { sky: `<defs>${lin('qs', [[0, '#080B20'], [.38, '#171C46'], [.62, '#39407A']])}${rad('qg', [[0, '#DDE3FF', .42], [.4, '#AEB9F2', .16], [1, '#AEB9F2', 0]])}</defs>${full(v, 'url(#qs)')}${stars(v, 80, 3, 250)}`, rays: null,
        sun: glow(92, my, 150, 'qg') + `<circle cx="92" cy="${fx(my)}" r="44" fill="#F3F0E2"/><g fill="#D9D6CB" opacity=".6"><circle cx="78" cy="${fx(my - 10)}" r="9"/><circle cx="104" cy="${fx(my + 12)}" r="12"/><circle cx="108" cy="${fx(my - 18)}" r="5"/><circle cx="82" cy="${fx(my + 20)}" r="5"/></g>`,
        clouds: strat(150, my + 40, 170, '#8D97D6', .2) + strat(320, my - 34, 120, '#8D97D6', .14) + strat(16, my + 82, 120, '#8D97D6', .14),
        land: ridge('q0', 244, 34, '#2C3269', '#454C8A', 2.6, 1, 0, 90) + ridge('q1', 284, 22, '#232860', '#363D78', 5.2, .8, 0, 60) + town
          + `<defs>${lin('q2', [[0, '#39427F'], [.3, '#1C2250'], [1, '#0C1030']], 318, b)}</defs><rect x="-700" y="318" width="1770" height="1000" fill="url(#q2)"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${fx(-60 + rnd(i, 21) * 480)}" y="${fx(322 + rnd(i, 22) * 18)}" width="${fx(10 + rnd(i, 23) * 26)}" height="1.300" rx=".6" fill="#F6CF8A" opacity=".32"/>`).join('')}`
          + `<defs>${lin('q3', [[0, '#171C48'], [1, '#0D1130']], 345, 360 + H * .22)}</defs><path d="M-90 352 C20 344 340 344 450 352 C440 ${fx(360 + H * .16)} 330 ${fx(360 + H * .2)} 200 ${fx(360 + H * .19)} C60 ${fx(360 + H * .22)} -70 ${fx(360 + H * .14)} -90 352Z" fill="url(#q3)"/>` + glints(108, 360 + H * .34, H * .44, 104, '#D5DCFF')
          + [[-70, 110], [-34, 150], [4, 118], [30, 78], [338, 92], [362, 136], [396, 160], [430, 120]].map(([x, h], i) => pine(x, 372 + (i % 3) * 8, h, i % 2 ? '#0F1332' : '#131840')).join('')
          + ridge('q4', 360 + H * .88, 14, '#0A0D28', '#070A1E', 4.4, 0, 0, 60) + reeds(v, '#0D1130', H * .5, 5) + reeds(v, '#070A1E', H * .3, 11, 80) };
    },
    // Ramadan: he is framed by a carved arch, with the city and the crescent behind and a tiled floor in front
    ramadan(v) {
      const b = v.y + v.h, H = b - 360, G = '#D9B36A', T = v.y + v.h * .13, L = 34, R = 326, arch = (i, k) => `M${L + i} 352 V${fx(T + 150)} C${L + i} ${fx(T + 78 + k)} ${fx(118 + i * .6)} ${fx(T + 62 + k)} 180 ${fx(T + k)} C${fx(242 - i * .6)} ${fx(T + 62 + k)} ${R - i} ${fx(T + 78 + k)} ${R - i} ${fx(T + 150)} V352`;
      const st8 = (x, y, r, w = 1.5) => `<g transform="translate(${fx(x)} ${fx(y)})" fill="none" stroke="${G}" stroke-width="${w}"><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}"/><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" transform="rotate(45)"/></g>`;
      const wall = [], n = Math.ceil((T + 240 - v.y) / 44); for (let j = 0; j < n + 8; j++) for (let i = -8; i <= 16; i++) wall.push(st8(4 + i * 44, v.y - 10 + j * 44, 11));
      return { sky: `<defs>${lin('qs', [[0, '#0A1030'], [.42, '#22306A'], [.62, '#7A5A86'], [.72, '#D79A7C']])}${rad('qg', [[0, '#FFE3A8', .5], [.5, '#F3B27A', .16], [1, '#F3B27A', 0]])}</defs>${full(v, 'url(#qs)')}${stars(v, 60, 8, 230)}`, rays: null,
        sun: glow(180, 300, 210, 'qg') + crescent(236, T + 118, 20, -28, '#F6E3B0').replace(/stroke="[^"]*"/g, 'stroke="none"'), clouds: strat(110, T + 160, 110, '#F2B79A', .22) + strat(262, T + 196, 90, '#F2B79A', .2),
        land: mosque(180, 330, 1.02, '#3A3A72', '#FFD98A') + mosque(66, 340, .72, '#2B2E62', '#FFD98A') + mosque(300, 340, .78, '#2B2E62', '#FFD98A') + mist('qa', 286, 70, '#E3A98A', .3)
          + `<defs>${lin('q0', [[0, '#0C1230'], [1, '#141B45']], v.y, 352)}${lin('q1', [[0, '#1A2150'], [.4, '#111737'], [1, '#090C20']], 350, b)}${rad('q2', [[0, '#FFC98A', .32], [1, '#FFC98A', 0]])}<clipPath id="q9"><path clip-rule="evenodd" d="M-700 ${fx(v.y - 60)} H1070 V352 H-700Z ${arch(-10, -14)}Z"/></clipPath></defs>`
          + `<path fill-rule="evenodd" d="M-700 ${fx(v.y - 60)} H1070 V352 H-700Z ${arch(0, 0)}Z" fill="url(#q0)"/><g clip-path="url(#q9)" opacity=".17">${wall.join('')}</g><path d="${arch(0, 0)}" fill="none" stroke="${G}" stroke-width="3"/><path d="${arch(-9, -12)}" fill="none" stroke="${G}" stroke-width="1.300" opacity=".7"/>`
          + `<rect x="-700" y="350" width="1770" height="1000" fill="url(#q1)"/><path d="M-700 350 H1070" stroke="${G}" stroke-width="2"/><ellipse cx="180" cy="${fx(360 + H * .16)}" rx="180" ry="${fx(H * .3)}" fill="url(#q2)"/>`
          + `<g opacity=".5">${[.08, .24, .5, .9].map(t => `<path d="M-700 ${fx(360 + H * t)} H1070" stroke="${G}" stroke-width="1" opacity=".55"/>`).join('')}${Array.from({ length: 15 }, (_, i) => `<path d="M${180 + (i - 7) * 60} 350 L${180 + (i - 7) * 176} ${fx(b + 20)}" stroke="${G}" stroke-width="1" opacity=".55"/>`).join('')}</g>`
          + `<g transform="translate(180 ${fx(360 + H * .5)}) scale(1 ${fx(H / 500)})"><g opacity=".9" fill="none" stroke="${G}" stroke-linejoin="round">${[[104, 2.4], [62, 1.8]].map(([q, w]) => `<path stroke-width="${w}" d="${Array.from({ length: 16 }, (_, i) => `${i ? 'L' : 'M'}${fx(Math.cos(i * Math.PI / 8) * q * (i % 2 ? .77 : 1))} ${fx(Math.sin(i * Math.PI / 8) * q * (i % 2 ? .77 : 1))}`).join('')}Z"/>`).join('')}<circle r="26" stroke-width="1.800"/>${Array.from({ length: 8 }, (_, i) => `<path stroke-width="1.200" d="M0 -26 V-62" transform="rotate(${i * 45 + 22.5})"/>`).join('')}</g><circle r="118" fill="none" stroke="${G}" stroke-width="2" opacity=".6"/><circle r="126" fill="none" stroke="${G}" stroke-width="1" opacity=".5"/></g>` };
    }
  };
  const opts = (o = {}) => { const h = o.hour ?? 13; return { ...o, eve: h >= 17 || h < 4 }; };
  function backdrop(mode, o = {}) {
    const B = (BACK[mode] || BACK.morning)(o.view || VIEW, opts(o)), u = 'b' + (++UID), f = z => typeof z === 'string' ? z.replace(/(id="|url\(#)(q\w)\b/g, `$1${u}$2`) : z;
    Object.keys(B).forEach(k => { B[k] = Array.isArray(B[k]) ? B[k].map(f) : f(B[k]); }); return B;
  }
  // one frame of the 3-second welcome: his layer only (o.layered), or the whole picture. o: mode, lang, dark, hour, view
  function frame(t, o = {}) {
    const mode = SCENES[o.mode] ? o.mode : 'morning', S = SCENES[mode](t), night = !!S.night, v = o.view || VIEW;
    const x = S.x, dy = S.dy || 0, bob = S.pose.bob || 0, sq = S.sq || 1;
    const zz = mode === 'bed' && t > 2.4 ? [0, 1, 2].map(i => { const p = ((t - 2.4) * .8 + i * .33) % 1; return `<text x="${fx(300 + p * 26)}" y="${fx(118 - p * 80)}" font-family="Fraunces, Georgia, serif" font-weight="900" font-size="${fx(16 + p * 16)}" fill="#F8F1E4" opacity="${fx(Math.sin(p * Math.PI))}">z</text>`; }).join('') : '';
    const sparks = (S.sparks || []).filter(s => s[2] > 0).map(([sx, sy, k]) => `<g transform="translate(${fx(x + sx)} ${sy}) scale(${fx(back(k) * (1 - seg(t, 2.6, 3) * .4))})">${star4(0, 0, 1)}</g>`).join('');
    const dr = back(seg(t, .05, .6)), hang = S.ramadan ? [[v.x + 34, .2, .95], [v.x + v.w - 34, .2, .95], [180, .06, .72]].map(([hx, k, sc], i) => { const y = v.y + v.h * k, a = Math.sin(t * 1.6 + i * 2) * 3, top = v.y - 20; return `<g transform="translate(0 ${fx(-(v.h * k + 90) * (1 - dr))}) rotate(${fx(a)} ${fx(hx)} ${fx(top)})"><path d="M${fx(hx)} ${fx(top)} V${fx(y)}" stroke="#D9B36A" stroke-width="1.600"/>${lantern(hx, y, sc, 0, 1.3)}</g>`; }).join('') : '';
    let bg = '';
    if (!o.layered) { const B = backdrop(mode, o); bg = B.sky + (B.rays ? `<g transform="rotate(${fx(t * 7)} ${B.rays[0]} ${B.rays[1]})" opacity="${B.rays[3]}">${B.rays[2]}</g>` : '') + B.sun + `<g transform="translate(${fx(t * 4)} 0)">${B.clouds}</g>` + B.land; }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 520"><defs>${defs()}</defs>${bg}${hang}
      <g transform="translate(180 360) scale(${SIZE}) translate(-180 -360)"><ellipse cx="${fx(x + 100)}" cy="360" rx="${fx(72 * (1 + bob / 60) * (1 - Math.min(.6, Math.abs(dy) / 500)))}" ry="8" fill="#1A0D12" opacity="${night || o.dark ? .38 : .2}"/>
      <g transform="translate(${fx(x - 15)} ${fx(56 + dy)}) scale(1.15) translate(100 250) scale(${fx(2 - sq)} ${fx(sq)}) translate(-100 -250)">${body(S.pose, S.face, { inked: o.inked !== false })}</g>${sparks}${zz}</g></svg>`;
  }
  // him alone, standing and alive: for the sign-in page and the guide. kind: hello | gym | bed | ramadan | ask
  function still(kind = 'hello', t = 0) {
    const br = Math.sin(t * 2.1), blink = t % 3.4 > 3.26;
    if (kind === 'gym') { const r = (1 - Math.cos(t * 2.6)) / 2, C = curlArm(150 * r), hip = hipArm(1); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-44 -14 320 300"><defs>${defs()}</defs>${body({ back: [hip.arm, C.arm], legs: STAND, front: [hip.hand, ...C.front], bob: -1.5 * r }, { headband: 1, look: 4, brows: 'fierce', mouth: r > .6 ? 'flat' : 'grin', sweat: 1, closed: blink ? 'down' : '' }, { inked: false })}</svg>`; }
    const wig = 13 * Math.sin(t * 6) * (t % 4 < 1.8 ? 1 : 0), R = thumbsArm(1, kind === 'ask' ? .5 : .96, 0, wig, 'open'), rest = walkPose(0, 1).arms[1];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-44 -14 320 300"><defs>${defs()}</defs>${body({ back: [...rest, R.arm], legs: STAND, front: [R.hand], bob: br * 1.4 }, { look: 3, mouth: kind === 'ask' ? 'grin' : 'big', closed: blink ? 'down' : '' }, { inked: false })}</svg>`;
  }
  // the seed sidekick: one shiny pomegranate seed with a face
  const seed = (x, y, sc = 1, a = 0, wink = false) => `<g transform="translate(${fx(x)} ${fx(y)}) rotate(${fx(a)}) scale(${sc})">`
    + `<path d="M0 -17 C10 -17 15 -7 14 3 C13 12 7 17 0 17 C-7 17 -13 12 -14 3 C-15 -7 -10 -17 0 -17Z" fill="#E0304C" stroke="${K}" stroke-width="3.4"/>`
    + `<ellipse cx="-6" cy="-7" rx="3.4" ry="5.4" fill="#FFC3CC" transform="rotate(24 -6 -7)"/>`
    + (wink ? L('M-6 1 q3 -2.4 6 0', 2.4) : `<circle cx="-3.6" cy="1" r="2.2" fill="${K}"/>`) + `<circle cx="4" cy="1" r="2.2" fill="${K}"/>` + L('M-3 7 q3 3 6 0', 2.2) + `</g>`;
  // a loader: Luqma walking on the spot with the seed hopping along, the ground sliding under them
  function walker(t, o = {}) {
    const u = t * .85, wp = walkPose(u), shift = (u * STEP * 2 * .8) % 24, hop = Math.abs(Math.sin(t * Math.PI * 3.4));
    const dashes = Array.from({ length: 16 }, (_, i) => `<path d="M${fx(i * 24 - shift)} 236 h12" stroke="${o.ground || K}" stroke-width="3" stroke-linecap="round" opacity=".35"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 250"><defs>${defs()}</defs>${dashes}<ellipse cx="146" cy="237" rx="${fx(56 + wp.bob)}" ry="6" fill="${K}" opacity=".12"/>`
      + `<g transform="translate(58 22) scale(.8)">${body({ back: [...wp.arms[1], ...wp.arms[0]], legs: wp.legs, front: [], bob: wp.bob, lean: 4 }, { look: 5, mouth: 'grin', turn: 10 }, { inked: false })}</g>`
      + `<ellipse cx="262" cy="237" rx="${fx(12 - hop * 4)}" ry="3.5" fill="${K}" opacity=".12"/>` + seed(262, 218 - hop * 26, 1.05, Math.sin(t * 10.7) * 10) + `</svg>`;
  }
  // which scene fits right now. hints: { ramadan, gymFrom, gymTo } (hours)
  function pickMode(d = new Date(), h = {}) {
    const hr = d.getHours() + d.getMinutes() / 60;
    if (h.ramadan) return 'ramadan';
    if (hr >= 21.5 || hr < 4) return 'bed';
    if (h.gymFrom != null && hr >= h.gymFrom && hr < h.gymTo) return 'gym';
    if (hr >= 4 && hr < 11) return 'morning';
    return 'plain';
  }
  window.Mascot = { grip, defs, head, body, frame, backdrop, still, pickMode, garland, lantern, crescent, seed, walker, POSES, GLOVE, shoe, walkPose, STEP };
})();
