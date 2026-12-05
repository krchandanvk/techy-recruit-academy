/**
 * The academy's own comic cast, drawn as inline SVG so every course looks the
 * same. Original characters (no third-party mascots):
 *   Guru   – experienced mentor who explains (navy kurta, glasses, grey hair)
 *   Chintu – curious fresher who asks what learners wonder (coral hoodie)
 *   Priya  – working professional with real-job examples (teal blazer)
 * Moods change only the eyebrows and mouth, so faces stay recognisable.
 */
export const CHARACTERS = ["guru", "chintu", "priya"] as const;
export const MOODS = ["happy", "thinking", "surprised", "explaining"] as const;
export type CharacterId = (typeof CHARACTERS)[number];
export type Mood = (typeof MOODS)[number];

const SKIN = { guru: "#C98B5E", chintu: "#E0A878", priya: "#D49A6A" };
const INK = "#1E2148";

function face(mood: Mood) {
  // Eyes are at y=58, centred around x=48 and x=72.
  const brows = {
    happy: `<path d="M40 49 q8 -5 16 0 M64 49 q8 -5 16 0"/>`,
    thinking: `<path d="M40 50 l16 -3 M64 46 l16 2"/>`,
    surprised: `<path d="M40 45 q8 -6 16 0 M64 45 q8 -6 16 0"/>`,
    explaining: `<path d="M40 49 l16 -1 M64 48 l16 1"/>`,
  }[mood];
  const eyes =
    mood === "surprised"
      ? `<circle cx="48" cy="58" r="4" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="72" cy="58" r="4" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="48" cy="58" r="1.8" fill="${INK}"/><circle cx="72" cy="58" r="1.8" fill="${INK}"/>`
      : mood === "happy"
        ? `<path d="M44 59 q4 -5 8 0 M68 59 q4 -5 8 0" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`
        : `<circle cx="48" cy="58" r="2.6" fill="${INK}"/><circle cx="72" cy="58" r="2.6" fill="${INK}"/>`;
  const mouth = {
    happy: `<path d="M50 72 q10 9 20 0" fill="#fff" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`,
    thinking: `<path d="M53 75 q6 -3 13 1" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`,
    surprised: `<ellipse cx="60" cy="75" rx="4.5" ry="5.5" fill="${INK}"/>`,
    explaining: `<path d="M51 72 q9 6 18 0 q-9 4 -18 0z" fill="${INK}"/>`,
  }[mood];
  return `<g fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round">${brows}</g>${eyes}${mouth}`;
}

function extra(mood: Mood, color: string) {
  if (mood === "thinking") return `<g fill="#fff" stroke="${INK}" stroke-width="1.5"><circle cx="100" cy="30" r="4"/><circle cx="108" cy="18" r="6"/></g>`;
  if (mood === "surprised") return `<g stroke="${color}" stroke-width="3" stroke-linecap="round"><path d="M100 26 l8 -6 M104 38 l10 -1 M14 26 l-8 -6"/></g>`;
  if (mood === "explaining") return `<path d="M96 112 q10 -14 2 -28" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/><circle cx="98" cy="82" r="5" fill="${color}" stroke="${INK}" stroke-width="2"/>`;
  return "";
}

export function characterSvg(id: CharacterId, mood: Mood): string {
  const skin = SKIN[id];
  let body = "";
  let hair = "";
  let acc = "";
  if (id === "guru") {
    body = `<path d="M18 140 q4 -34 42 -38 q38 4 42 38z" fill="#2B2F66" stroke="${INK}" stroke-width="2.5"/><path d="M60 104 v30" stroke="#F0C674" stroke-width="3"/><circle cx="60" cy="114" r="1.6" fill="#F0C674"/><circle cx="60" cy="124" r="1.6" fill="#F0C674"/>`;
    hair = `<path d="M33 52 q-2 -26 27 -28 q29 2 27 28 q-4 -12 -10 -14 q-17 -6 -34 0 q-6 2 -10 14z" fill="#B8BCC8" stroke="${INK}" stroke-width="2.5"/><path d="M44 80 q16 14 32 0 q-2 12 -16 14 q-14 -2 -16 -14z" fill="#B8BCC8" stroke="${INK}" stroke-width="2"/>`;
    acc = `<g fill="none" stroke="${INK}" stroke-width="2.2"><circle cx="48" cy="58" r="8"/><circle cx="72" cy="58" r="8"/><path d="M56 58 h8 M40 57 l-6 -2 M80 57 l6 -2"/></g>`;
  } else if (id === "chintu") {
    body = `<path d="M18 140 q4 -34 42 -38 q38 4 42 38z" fill="#F07467" stroke="${INK}" stroke-width="2.5"/><path d="M44 104 q16 12 32 0" fill="none" stroke="${INK}" stroke-width="2.2"/><path d="M52 110 v14 M68 110 v14" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
    hair = `<path d="M33 54 q-4 -30 27 -30 q31 0 27 30 l-5 -12 -5 6 -4 -12 -6 8 -5 -12 -5 10 -5 -10 -4 12 -5 -6z" fill="#22243A" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  } else {
    body = `<path d="M18 140 q4 -34 42 -38 q38 4 42 38z" fill="#0F766E" stroke="${INK}" stroke-width="2.5"/><path d="M60 102 l-12 20 12 18 12 -18z" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M48 122 l-8 -18 M72 122 l8 -18" stroke="${INK}" stroke-width="2"/>`;
    hair = `<path d="M30 70 q-6 -46 30 -46 q36 0 30 46 q-4 -20 -8 -26 q-20 8 -44 0 q-4 6 -8 26z" fill="#3B2418" stroke="${INK}" stroke-width="2.5"/><circle cx="60" cy="20" r="9" fill="#3B2418" stroke="${INK}" stroke-width="2.5"/>`;
    acc = `<circle cx="34" cy="68" r="2.5" fill="#F0C674"/><circle cx="86" cy="68" r="2.5" fill="#F0C674"/>`;
  }
  const head = `<path d="M54 92 h12 v12 h-12z" fill="${skin}"/><ellipse cx="60" cy="60" rx="26" ry="30" fill="${skin}" stroke="${INK}" stroke-width="2.5"/>`;
  const cheeks = mood === "happy" ? `<circle cx="42" cy="68" r="4" fill="#F07467" opacity=".35"/><circle cx="78" cy="68" r="4" fill="#F07467" opacity=".35"/>` : "";
  const label = `${id[0].toUpperCase()}${id.slice(1)}, ${mood}`;
  return `<svg viewBox="0 0 120 140" role="img" aria-label="${label}" class="vx-avatar">${body}${head}${hair}${cheeks}${face(mood)}${acc}${extra(mood, id === "chintu" ? "#F07467" : id === "guru" ? "#F0C674" : "#0F766E")}</svg>`;
}
