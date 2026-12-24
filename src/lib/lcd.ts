/** Character LCD (20x4, HD44780 style): 5x7 glyphs drawn as SVG path data. */
const glyphs: Record<string, string> = {
  "%": "2313086462", "+": "08083E0808", "-": "0808080808", ".": "0060600000", "/": "2010080402", ":": "0036360000", "|": "00007F0000", "°": "0006090906", "!": "00005F0000",
  "0": "3E5149453E", "1": "00427F4000", "2": "4261514946", "3": "2141454B31", "4": "1814127F10", "5": "2745454539", "6": "3C4A494930", "7": "0171090503", "8": "3649494936", "9": "064949291E",
  A: "7E1111117E", B: "7F49494936", C: "3E41414122", D: "7F4141221C", E: "7F49494941", F: "7F09090901", G: "3E4149497A", H: "7F0808087F", I: "00417F4100", J: "2040413F01", K: "7F08142241", L: "7F40404040", M: "7F020C027F",
  N: "7F0408107F", O: "3E4141413E", P: "7F09090906", Q: "3E4151215E", R: "7F09192946", S: "4649494931", T: "01017F0101", U: "3F4040403F", V: "1F2040201F", W: "3F4038403F", X: "6314081463", Y: "0708700807", Z: "6151494543",
  a: "2054545478", b: "7F48444438", c: "3844444420", d: "384444487F", e: "3854545418", f: "087E090102", g: "0C5252523E", h: "7F08040478", i: "00447D4000", j: "2040443D00", k: "7F10284400", l: "00417F4000", m: "7C04180478",
  n: "7C08040478", o: "3844444438", p: "7C14141408", q: "081414187C", r: "7C08040408", s: "4854545420", t: "043F444020", u: "3C4040207C", v: "1C2040201C", w: "3C4030403C", x: "4428102844", y: "0C5050503C", z: "4464544C44",
};

export const LCD_COLS = 20;
/** One dot is 2 units, one character cell 12 x 20 units. */
export const CELL_W = 12;
export const CELL_H = 20;

export function charPath(char: string, col: number, row: number) {
  const hex = glyphs[char];
  if (!hex) return "";
  let d = "";
  for (let c = 0; c < 5; c++) {
    const bits = parseInt(hex.slice(c * 2, c * 2 + 2), 16);
    for (let r = 0; r < 7; r++) if (bits & (1 << r)) d += `M${col * CELL_W + c * 2} ${row * CELL_H + r * 2}h1.8v1.8h-1.8z`;
  }
  return d;
}

export const linePath = (text: string, row: number) => [...text].slice(0, LCD_COLS).map((char, col) => charPath(char, col, row)).join("");

/** Column where a line starts when it is centred between the two side bars. */
export const centre = (text: string) => Math.floor((LCD_COLS - text.length) / 2);
export const framed = (text: string, width = text.length) => `|${(" ".repeat(Math.max(0, Math.floor((18 - width) / 2))) + text).padEnd(18).slice(0, 18)}|`;

export const lcdRule = "-".repeat(LCD_COLS);
export const lcdPhrases = ["Embedded Solution", "IoT Solution", "PCB Design", "Simulation", "App and Web", "3D Design"];
