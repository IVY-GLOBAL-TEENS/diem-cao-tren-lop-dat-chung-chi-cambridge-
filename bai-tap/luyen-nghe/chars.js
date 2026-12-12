/* IVY Teen · Luyện nghe – nhóm nhân vật minh hoạ vẽ tay (SVG, tự thiết kế).
 * Cú (tai nghe) · Nhím (micro) · Rùa (đồng hồ) · Mèo (sổ ghi chép) · Cánh cụt (chào "Hi!").
 * LN_CHAR(kind, w) → chuỗi <svg>; LN_CAST = thứ tự dùng xoay vòng cho các lesson. */
(function () {
  const INK = "#1d1a17";
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // lông lởm chởm: các nét ngắn hướng ra ngoài, rải trong một hình elip
  function fur(cx, cy, rx, ry, n, col, s0) {
    seed = s0 || 11; let o = "";
    for (let i = 0; i < n; i++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.92;
      const x = cx + Math.cos(a) * rx * r, y = cy + Math.sin(a) * ry * r;
      const d = a + (rnd() - 0.5) * 0.9, L = 3.5 + rnd() * 4;
      o += `M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(d) * L).toFixed(1)} ${(Math.sin(d) * L).toFixed(1)}`;
    }
    return `<path d="${o}" stroke="${col}" stroke-width="1.4" stroke-linecap="round" fill="none" opacity=".7"/>`;
  }
  const shadow = `<ellipse cx="60" cy="152" rx="40" ry="6.5" fill="#cfc4a8" opacity=".85"/>`;
  const st = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`;
  const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.35}" r="${r * 0.35}" fill="#fff"/>`;

  const C = {
    owl: () => `${shadow}
      <ellipse cx="49" cy="148" rx="7" ry="4" fill="#f2b705" ${st}/><ellipse cx="71" cy="148" rx="7" ry="4" fill="#f2b705" ${st}/>
      <path d="M28 64 L33 38 L46 54 Z M92 64 L87 38 L74 54 Z" fill="#c85d1d" ${st}/>
      <ellipse cx="60" cy="96" rx="38" ry="50" fill="#e8742a" ${st}/>${fur(60, 96, 36, 48, 150, "#7a3510", 3)}
      <ellipse cx="60" cy="112" rx="22" ry="29" fill="#f8e7c6" ${st}/>
      <path d="M50 104q4 4 8 0M62 104q4 4 8 0M54 116q4 4 8 0M50 128q4 4 8 0M62 128q4 4 8 0" stroke="#c9a77a" stroke-width="1.8" fill="none"/>
      <ellipse cx="24" cy="102" rx="9" ry="24" fill="#c85d1d" ${st} transform="rotate(12 24 102)"/><ellipse cx="96" cy="102" rx="9" ry="24" fill="#c85d1d" ${st} transform="rotate(-12 96 102)"/>
      <circle cx="46" cy="76" r="13" fill="#fff" ${st}/><circle cx="74" cy="76" r="13" fill="#fff" ${st}/>${eye(47, 77, 5.5)}${eye(73, 77, 5.5)}
      <path d="M55 88 L65 88 L60 97 Z" fill="#f2b705" ${st}/>
      <path d="M20 82 Q20 34 60 34 Q100 34 100 82" stroke="#1f9e8f" stroke-width="7" fill="none" stroke-linecap="round"/>
      <rect x="11" y="70" width="15" height="26" rx="7" fill="#1f9e8f" ${st}/><rect x="94" y="70" width="15" height="26" rx="7" fill="#1f9e8f" ${st}/>
      <rect x="14" y="76" width="4" height="12" rx="2" fill="#fff" opacity=".6"/>`,

    hedgehog: () => {
      seed = 5; let sp = "M18 104";
      for (let i = 0; i <= 14; i++) { const a = Math.PI * (1.05 + i / 14 * 0.95), r = 46 + (i % 2 ? 0 : 12); sp += `L${(62 + Math.cos(a) * r).toFixed(1)} ${(96 + Math.sin(a) * r * 0.95).toFixed(1)}`; }
      return `${shadow}
      <path d="${sp} L108 104 Z" fill="#7a4a21" ${st}/>${fur(62, 80, 40, 30, 110, "#3b210c", 9)}
      <rect x="44" y="136" width="9" height="12" fill="${INK}"/><rect x="67" y="136" width="9" height="12" fill="${INK}"/>
      <ellipse cx="48" cy="149" rx="9" ry="4.5" fill="${INK}"/><ellipse cx="72" cy="149" rx="9" ry="4.5" fill="${INK}"/>
      <path d="M40 110 L80 110 L92 140 L28 140 Z" fill="#d9a400" ${st}/><path d="M46 110 l14 9 l14 -9" fill="#fff" ${st}/>
      <ellipse cx="64" cy="88" rx="27" ry="26" fill="#f3d9b1" ${st}/>${fur(64, 88, 24, 22, 40, "#c79d6a", 2)}
      ${eye(55, 84, 3.6)}${eye(73, 84, 3.6)}<circle cx="64" cy="94" r="4.5" fill="#f49ac1" ${st}/>
      <path d="M58 101 q6 5 12 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="49" cy="96" r="4" fill="#f49ac1" opacity=".55"/><circle cx="79" cy="96" r="4" fill="#f49ac1" opacity=".55"/>
      <path d="M84 120 L98 106" stroke="#f3d9b1" stroke-width="7" stroke-linecap="round"/><path d="M84 120 L98 106" stroke="${INK}" stroke-width="1.5" fill="none" opacity=".4"/>
      <rect x="97" y="96" width="6" height="20" rx="3" fill="#444" ${st} transform="rotate(35 100 106)"/>
      <circle cx="106" cy="92" r="9" fill="#9a9a9a" ${st}/><path d="M100 89h12M100 93h12M103 86v12M107 85v14" stroke="${INK}" stroke-width="1" opacity=".5"/>`;
    },

    turtle: () => `${shadow}
      <ellipse cx="36" cy="140" rx="9" ry="8" fill="#9cc27a" ${st}/><ellipse cx="82" cy="140" rx="9" ry="8" fill="#9cc27a" ${st}/>
      <path d="M18 132 Q18 76 60 76 Q102 76 102 132 Z" fill="#5d6b2e" ${st}/>
      <path d="M44 92 L60 84 L76 92 L76 108 L60 116 L44 108 Z M44 108 L30 118 M76 108 L90 118 M60 116 L60 132 M44 92 L32 88 M76 92 L88 88" fill="#7d8f3c" stroke="#c9d38a" stroke-width="2"/>
      <path d="M14 132 H106" ${st}/>
      <circle cx="102" cy="104" r="17" fill="#9cc27a" ${st}/>${fur(102, 104, 15, 15, 18, "#5d7a3e", 4)}
      ${eye(106, 100, 3.5)}<path d="M100 112 q6 4 11 -1" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="113" cy="107" r="3" fill="#f49ac1" opacity=".6"/>
      <path d="M22 46 l-6 -6 M46 46 l6 -6" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="17" cy="39" r="5" fill="#e8742a" ${st}/><circle cx="51" cy="39" r="5" fill="#e8742a" ${st}/>
      <circle cx="34" cy="58" r="18" fill="#fff" stroke="#e8742a" stroke-width="5"/><circle cx="34" cy="58" r="18" fill="none" ${st}/>
      <path d="M34 58 V47 M34 58 L42 62" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><circle cx="34" cy="58" r="2" fill="#e0403a"/>
      <path d="M26 74 L22 82 M42 74 L46 82" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,

    cat: () => `${shadow}
      <path d="M86 138 Q112 132 104 108 Q100 96 92 102" stroke="#7d7d7d" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M86 138 Q112 132 104 108 Q100 96 92 102" stroke="${INK}" stroke-width="1.4" fill="none" opacity=".5"/>
      <rect x="36" y="96" width="48" height="48" rx="16" fill="#fff" ${st}/>
      <path d="M38 108h44M37 120h46M38 132h44" stroke="#1f9e8f" stroke-width="5"/><rect x="36" y="96" width="48" height="48" rx="16" fill="none" ${st}/>
      <ellipse cx="47" cy="148" rx="9" ry="4.5" fill="#f49ac1" ${st}/><ellipse cx="73" cy="148" rx="9" ry="4.5" fill="#f49ac1" ${st}/>
      <path d="M30 50 L36 22 L52 40 Z M90 50 L84 22 L68 40 Z" fill="#9a9a9a" ${st}/><path d="M35 44 L38 30 L46 40 Z M85 44 L82 30 L74 40 Z" fill="#f49ac1"/>
      <ellipse cx="60" cy="66" rx="33" ry="30" fill="#9a9a9a" ${st}/>${fur(60, 66, 31, 28, 120, "#555", 8)}
      <ellipse cx="60" cy="78" rx="14" ry="10" fill="#f1ece2"/>
      ${eye(48, 62, 4.5)}${eye(72, 62, 4.5)}<path d="M56 73 L64 73 L60 78 Z" fill="#f49ac1" ${st}/>
      <path d="M60 78 q-5 6 -9 2 M60 78 q5 6 9 2 M44 76 L28 72 M44 80 L28 82 M76 76 L92 72 M76 80 L92 82" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <rect x="44" y="106" width="32" height="24" rx="3" fill="#e0403a" ${st} transform="rotate(-6 60 118)"/>
      <path d="M50 113h20M50 119h16" stroke="#fff" stroke-width="2" transform="rotate(-6 60 118)"/>
      <circle cx="44" cy="118" r="6" fill="#9a9a9a" ${st}/><circle cx="76" cy="116" r="6" fill="#9a9a9a" ${st}/>`,

    penguin: () => `${shadow}
      <ellipse cx="48" cy="148" rx="10" ry="4.5" fill="#f2a20c" ${st}/><ellipse cx="72" cy="148" rx="10" ry="4.5" fill="#f2a20c" ${st}/>
      <ellipse cx="60" cy="96" rx="34" ry="52" fill="#2a2a33" ${st}/>${fur(60, 96, 32, 50, 90, "#6b6b80", 6)}
      <ellipse cx="60" cy="108" rx="22" ry="36" fill="#fbf7ee" ${st}/>
      <ellipse cx="24" cy="104" rx="8" ry="24" fill="#2a2a33" ${st} transform="rotate(20 24 104)"/>
      <ellipse cx="98" cy="82" rx="8" ry="22" fill="#2a2a33" ${st} transform="rotate(-150 98 82)"/>
      ${eye(50, 68, 4.5)}${eye(70, 68, 4.5)}<path d="M53 76 L67 76 L60 86 Z" fill="#f2a20c" ${st}/>
      <circle cx="44" cy="80" r="4" fill="#f49ac1" opacity=".6"/><circle cx="76" cy="80" r="4" fill="#f49ac1" opacity=".6"/>
      <path d="M32 92 Q60 104 88 92 L88 100 Q60 112 32 100 Z" fill="#2246d8" ${st}/><path d="M74 100 L82 124 L72 124 L68 102" fill="#2246d8" ${st}/>
      <path d="M74 118h8" stroke="#ffc83d" stroke-width="2"/>
      <path d="M84 20 h30 a6 6 0 0 1 6 6 v16 a6 6 0 0 1 -6 6 h-18 l-8 8 v-8 h-4 a6 6 0 0 1 -6 -6 v-16 a6 6 0 0 1 6 -6z" fill="#fff" ${st}/>
      <text x="99" y="40" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="15" fill="#e0403a">Hi!</text>`
  };
  window.LN_CAST = ["owl", "turtle", "hedgehog", "cat", "penguin"];
  window.LN_CHAR = (k, w, label) => `<svg class="chr" viewBox="0 0 ${k === "penguin" ? 126 : 120} 160" width="${w || 120}" role="img" aria-label="${label || k}" xmlns="http://www.w3.org/2000/svg">${(C[k] || C.owl)()}</svg>`;
})();
