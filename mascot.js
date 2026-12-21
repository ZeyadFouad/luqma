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
  // a striped nightcap that flops to the right, with a pompom; it sits over the crown
  const NIGHTCAP = `<path d="M52 66 C58 34 92 20 124 26 C150 30 172 44 186 70 C176 60 164 54 150 52 C152 60 150 66 148 70 Q100 56 52 66Z" fill="#3D56B8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M74 40 C84 36 92 50 86 60M104 28 C116 30 118 48 110 58M134 32 C146 38 144 52 136 58M160 46 C168 52 168 58 164 62" fill="none" stroke="#F4D35E" stroke-width="5" stroke-linecap="round"/>`
    + `<path d="M50 70 Q100 52 150 68 L148 80 Q100 64 52 82Z" fill="#F4EBDD" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/>`
    + `<circle cx="188" cy="74" r="10" fill="#F4EBDD" stroke="${K}" stroke-width="4.5"/>`;
  function pom(f = {}, o = {}) {
    const id = 'mb' + (++UID), mp = o.misprint === false ? [0, 0] : (o.mp || [3, -2]), T = `translate(${mp[0]} ${mp[1]})`;
    return `<defs><clipPath id="${id}"><path d="${BODY}"/></clipPath></defs>
      <path d="${CROWNP}" fill="${CROWN}" transform="${T}"/><path d="${CROWNP}" fill="none" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
      <g transform="${T}"><path d="${BODY}" fill="${DK}"/><g clip-path="url(#${id})"><rect width="200" height="200" fill="url(#mHt)"/><circle cx="90" cy="104" r="86" fill="${RED}"/><ellipse cx="58" cy="78" rx="16" ry="9" fill="#FFB2BE" transform="rotate(-35 58 78)"/><circle cx="48" cy="96" r="3.5" fill="#FFB2BE"/>${[[140, 70], [150, 150], [60, 160], [130, 176], [158, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${DK}"/>`).join('')}</g>
      <g transform="translate(${f.turn || 0} 0)"><ellipse cx="62" cy="128" rx="${10 - (f.turn || 0) * .25}" ry="6" fill="#FF7F96" opacity=".85"/><ellipse cx="140" cy="128" rx="10" ry="6" fill="#FF7F96" opacity=".85"/></g></g>
      <path d="${BODY}" fill="none" stroke="${K}" stroke-width="5.5"/>${L('M84 44l1-14', 3, '#C9405A')}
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
      legs.push(hose(`M${f.hx} ${hipY} C${f.hx + bend} ${hipY + 22} ${f.x + bend * .4} ${f.y - 18} ${f.x} ${f.y}`, 13, f.far ? '#741226' : LIMB), shoe(f.x, f.y, f.dir, f.tilt, f.far ? .22 * (1 - b) : 0));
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
    return { arm: ahose(`M${m(170)} ${sy} C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${hx} ${hy}`), hand: g === 'grip' ? grip(hx, hy, r, obj) : hand(hx, hy, side < 0 ? 'badgeFistB' : g === 'open' ? 'badgeOpen' : g === 'fist' ? 'badgeFistP' : k < .5 ? 'badgeOpen' : badgeUpE(clamp(e, 0, 1.1)), r, 1.05 + .06 * Math.sin(Math.PI * clamp(e))) };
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
  // shared walk-in: returns where he is and his walking pose until he stops
  function walkIn(t, walkEnd, pace = 1, carry) {
    const D = 230, v = D / (walkEnd - .35 + .35 * .5);
    const dist = t < walkEnd - .35 ? v * t : v * (walkEnd - .35) + v * .35 * (() => { const s = seg(t, walkEnd - .35, walkEnd); return s - s * s / 2; })();
    const u = dist / 1.15 / (STEP * 2) * pace + .06, st = seg(t, walkEnd - .14, walkEnd + .22), wp = walkPose(u, st), s = seg(t, walkEnd + .05, walkEnd + .35);
    return { x: -150 + dist, wp, st, sq: 1 - Math.sin(s * Math.PI) * .06, lean: 4 * (1 - eio(st)) - 5 * Math.sin(s * Math.PI) * (1 - s * .3) };
  }
  const SCENES = {
    // morning: walks in, stops, one thumbs up and a wink
    morning(t) {
      const stopEnd = 1.7, W = walkIn(t, 1.35);
      let pose, sq = W.sq;
      if (t < stopEnd) pose = { back: [...W.wp.arms[0]], legs: W.wp.legs, front: [...W.wp.arms[1]], bob: W.wp.bob, lean: W.lean };
      else {
        const k = back(seg(t, 1.78, 2.06)) - .09 * Math.sin(Math.PI * seg(t, stopEnd, 1.84)), e = back(seg(t, 1.98, 2.18)), wt = seg(t, 2.24, 2.7);
        sq = 1 + .035 * Math.sin(Math.PI * seg(t, 2.0, 2.22));
        const R1 = thumbsArm(1, clamp(k, -.12, 1.08), e, 6 * Math.sin(wt * Math.PI * 4) * (1 - wt));
        pose = { back: [...walkPose(0, 1).arms[1], R1.arm], legs: STAND, front: [R1.hand], bob: -2.5 * Math.sin(Math.PI * seg(t, 1.98, 2.24)), lean: -2.5 * eio(seg(t, 1.8, 2.1)) };
      }
      const face = t < stopEnd ? { look: 5, mouth: 'grin', turn: 12 * (1 - eio(seg(t, 1.3, stopEnd))) } : t < 2.02 ? { look: -2, lookY: -2, mouth: 'o' } : { look: 4, closeR: t < 2.1 ? 'down' : 'happy', mouth: 'smirk' };
      return { x: W.x, pose, face, sq, rays: seg(t, 1.4, 1.95), sparks: [[252, 122, seg(t, 2.1, 2.45)], [236, 92, seg(t, 2.18, 2.5) * .6]] };
    },
    // gym: drops in wearing a sweatband, curls a dumbbell twice, presses it overhead
    gym(t) {
      const x = 80, fall = t < .42 ? -330 * Math.pow(1 - seg(t, 0, .42), 2) : 0;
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
      const x = 80, rise = t < .5 ? 330 * (1 - back(seg(t, 0, .5))) : 0, sq = 1 - .1 * Math.sin(Math.PI * seg(t, .46, .66)) + .05 * Math.sin(Math.PI * seg(t, 1.72, 2.0));
      const k = .5 * back(seg(t, 1.7, 2.05)), Lr = thumbsArm(-1, k), Rr = thumbsArm(1, k, 0, 0, 'open');
      const face = { look: t > .7 && t < 1.0 ? -7 : t > 1.0 && t < 1.32 ? 7 : 2, mouth: t > 1.7 ? 'big' : 'grin', closed: t > 1.42 && t < 1.52 ? 'down' : '', closeL: t > 2.1 ? '' : '', brows: t > 1.7 ? 'up' : '' };
      return { x, dy: rise, pose: { back: [Lr.arm, Rr.arm], legs: STAND, front: [Lr.hand, Rr.hand], bob: -6 * Math.sin(Math.PI * seg(t, 1.72, 2.02)) }, face, sq, rays: seg(t, 1.6, 2.1),
        sparks: [[30, 150, seg(t, 2.0, 2.3) * .7], [262, 150, seg(t, 2.05, 2.35) * .7]] };
    },
    // bedtime: shuffles in with a nightcap and a pillow, yawns and stretches, dozes off
    bed(t) {
      const stopEnd = 1.85, W = walkIn(t, 1.5), hold = [ahose('M30 132 C10 146 12 170 32 174'), pillow(38, 158, -14), hand(32, 174, 'badgeFistB', 120, 1.05)];
      let pose, sq = W.sq;
      if (t < stopEnd) pose = { back: [hold[0], W.wp.arms[0][0]], legs: W.wp.legs, front: [W.wp.arms[0][1], hold[1], hold[2]], bob: W.wp.bob * .6, lean: W.lean * .6 };
      else {
        const y = Math.sin(Math.PI * seg(t, 1.9, 2.5)), R1 = thumbsArm(1, .85 * y, 0, 0, 'open');
        sq = 1 + .05 * y;
        pose = { back: [hold[0], R1.arm], legs: STAND, front: [hold[1], hold[2], R1.hand], bob: -3 * y, lean: 3 * eio(seg(t, 2.5, 2.9)) };
      }
      const yawn = t > 1.9 && t < 2.5, face = { cap: 1, look: 2, lookY: 2, mouth: yawn ? 'o' : 'flat', closed: 'down', zz: t > 2.55 ? 1 : 0, turn: t < stopEnd ? 8 * (1 - eio(seg(t, 1.5, stopEnd))) : 0 };
      return { x: W.x, pose, face, sq, rays: 0, night: 1 };
    },
    // Ramadan: lanterns drop in on a garland, he walks in carrying a lantern, lifts it up, the crescent rises
    ramadan(t) {
      const stopEnd = 1.7, W = walkIn(t, 1.35), sw = Math.sin(t * 5.2) * 10 * (1 - seg(t, 2.4, 3) * .6);
      const carry = k => { const R1 = thumbsArm(1, k, 0, 0, 'grip', LHANDLE); const m = R1.hand.match(/translate\(([-\d.]+) ([-\d.]+)\) rotate\(([-\d.]+)\)/), r = +m[3] * Math.PI / 180;
        return { arm: R1.arm, hand: R1.hand, at: [+m[1] + 15.75 * Math.sin(r), +m[2] - 15.75 * Math.cos(r)] }; };   // the lantern hangs from its handle, inside the closed fist
      let pose, sq = W.sq, c;
      if (t < stopEnd) { c = carry(.32); pose = { back: [c.arm], legs: W.wp.legs, front: [...W.wp.arms[1], lantern(c.at[0], c.at[1] - 3, .9, sw), c.hand], bob: W.wp.bob, lean: W.lean }; }   // left arm swings, right arm carries the lantern
      else { const k = .32 + .32 * back(seg(t, 1.76, 2.1)); c = carry(clamp(k, 0, 1.04));   // holds the lantern out to the side, hanging free sq = 1 + .03 * Math.sin(Math.PI * seg(t, 1.95, 2.2));
        pose = { back: [...walkPose(0, 1).arms[1], c.arm], legs: STAND, front: [lantern(c.at[0], c.at[1] - 3, .9, sw, 1 + .6 * seg(t, 2.0, 2.4)), c.hand], bob: 0, lean: -2 * eio(seg(t, 1.8, 2.1)) }; }
      const face = t < stopEnd ? { look: 5, mouth: 'grin', turn: 12 * (1 - eio(seg(t, 1.3, stopEnd))) } : { look: 5, lookY: -3, closeR: t > 2.05 && t < 2.13 ? 'down' : t > 2.13 ? 'happy' : '', mouth: 'big' };
      return { x: W.x, pose, face, sq, rays: 0, night: 1, ramadan: 1 };
    },
  };
  const SUB = { morning: 'صباح الخير · GOOD MORNING', gym: 'وقت التمرين · GYM TIME', plain: 'لقمة · YOUR FOOD NOTEBOOK', bed: 'تصبح على خير · GOOD NIGHT', ramadan: 'رمضان كريم · RAMADAN KAREEM' };
  // one frame of the 3-second welcome. o.mode picks the scene; o.dark for the dark theme
  function frame(t, o = {}) {
    const mode = SCENES[o.mode] ? o.mode : 'morning', S = SCENES[mode](t), night = !!S.night;
    const bg = night ? (S.ramadan ? '#1B2550' : '#1D2140') : (o.bg || '#FFF4E6'), ray = o.ray || '#F9E2D2';
    const fg = night ? '#F4EBDD' : (o.fg || K), fg2 = night ? (S.ramadan ? GOLD : '#AFA9D6') : (o.fg2 || '#6B5D57');
    const x = S.x, dy = S.dy || 0, bob = S.pose.bob || 0, sq = S.sq || 1;
    const name = back(seg(t, 2.2, 2.62)), sub = seg(t, 2.5, 2.88);
    const sun = S.rays ? Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return `<path d="M0 0 L${fx(Math.cos(a) * 400)} ${fx(Math.sin(a) * 400)} L${fx(Math.cos(a + .1) * 400)} ${fx(Math.sin(a + .1) * 400)}Z"/>`; }).join('') : '';
    let sky = '';
    if (night) {
      const stars = [[40, 60], [300, 40], [250, 120], [70, 180], [320, 200], [150, 30], [200, 80], [30, 300], [330, 320]];
      sky = stars.map(([sx, sy], i) => `<circle cx="${sx}" cy="${sy}" r="${fx(1.6 + 1.2 * (.5 + .5 * Math.sin(t * 4 + i * 1.7)))}" fill="#F4EBDD" opacity="${fx(.45 + .4 * Math.sin(t * 3 + i))}"/>`).join('');
      if (S.ramadan) sky += crescent(292, 96 - 20 * (1 - easeOut(seg(t, 1.3, 2.0))), 30, -28) + garland(360, back(seg(t, .05, .6)), Math.sin(t * 3) * 6);
      else sky += crescent(74, 92, 30, -30);
    }
    const zz = mode === 'bed' && t > 2.55 ? [0, 1, 2].map(i => { const p = ((t - 2.55) * .9 + i * .33) % 1; return `<text x="${fx(x + 230 + p * 30)}" y="${fx(150 - p * 90)}" font-family="Georgia,serif" font-weight="700" font-size="${fx(18 + p * 14)}" fill="#F4EBDD" opacity="${fx(Math.sin(p * Math.PI))}">z</text>`; }).join('') : '';
    const sparks = (S.sparks || []).filter(s => s[2] > 0).map(([sx, sy, k]) => `<g transform="translate(${fx(x + sx)} ${sy}) scale(${fx(back(k) * (1 - seg(t, 2.6, 3) * .4))})">${star4(0, 0, 1)}</g>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 520"><defs>${defs()}</defs>
      <rect width="360" height="520" fill="${bg}"/>${sky}
      ${sun ? `<g transform="translate(180 230) rotate(${fx((t * 12) % 360)})" fill="${ray}" opacity="${fx(S.rays)}">${sun}</g>` : ''}
      <ellipse cx="${fx(x + 100)}" cy="358" rx="${fx(70 * (1 + bob / 60) * (1 - Math.min(.6, Math.abs(dy) / 500)))}" ry="9" fill="${night ? '#000' : (o.shadow || K)}" opacity="${night ? .3 : .14}"/>
      <g transform="translate(${fx(x - 15)} ${fx(56 + dy)}) scale(1.15) translate(100 250) scale(${fx(2 - sq)} ${fx(sq)}) translate(-100 -250)">${body(S.pose, S.face, { inked: o.inked !== false })}</g>
      ${sparks}${zz}
      <g transform="translate(180 440) scale(${fx(Math.max(0, name))})"><text text-anchor="middle" font-family="${o.font || 'Fraunces, Georgia, serif'}" font-weight="900" font-size="64" fill="${fg}" y="0">Luqma</text></g>
      <text x="180" y="476" text-anchor="middle" font-family="Tajawal, system-ui, sans-serif" font-weight="700" font-size="15" fill="${fg2}" opacity="${fx(sub)}" letter-spacing="1">${SUB[mode]}</text></svg>`;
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
      + `<g transform="translate(58 22) scale(.8)">${body({ back: [...wp.arms[0]], legs: wp.legs, front: [...wp.arms[1]], bob: wp.bob, lean: 4 }, { look: 5, mouth: 'grin', turn: 10 }, { inked: false })}</g>`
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
  window.Mascot = { grip, defs, head, body, frame, pickMode, garland, lantern, crescent, seed, walker, POSES, GLOVE, shoe, walkPose, STEP };
})();
