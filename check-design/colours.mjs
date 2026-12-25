import { blankNames, blankUrls, cssDeclarations, valueEnd } from "./read-source.mjs";

const NAMED_COLOURS = [
  ..."aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown".split(" "),
  ..."burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan".split(" "),
  ..."darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid".split(" "),
  ..."darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet".split(" "),
  ..."deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro".split(" "),
  ..."ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki".split(" "),
  ..."lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow".split(" "),
  ..."lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray".split(" "),
  ..."lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine".split(" "),
  ..."mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen".split(" "),
  ..."mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace".split(" "),
  ..."olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred".split(" "),
  ..."papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue".split(" "),
  ..."saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey".split(" "),
  ..."snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow".split(" "),
  "yellowgreen",
];

const NAMED = new RegExp(`(?<![\\w.#-])(?:${NAMED_COLOURS.join("|")})(?![\\w(-])`, "gi");
const HEX = /(?<![\w&])#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})(?![\w-])/gi;
const COLOUR_FUNCTION = /(?<![\w-])(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\((?:[^()]|\([^()]*\))*\)/gi;

const CSS_COLOUR_PROPERTY = /^(?:--.*|.*color|fill|stroke|filter|(?:background|border|outline|mask)(?:-.*)?|.*shadow)$/;
const SCRIPT_COLOUR_KEY =
  /(?<![\w-])(?:color|background(?:Color)?|border(?:Top|Right|Bottom|Left)?(?:Color)?|outline(?:Color)?|(?:box|text)Shadow|fill|stroke|(?:stop|flood|accent|caret)Color|(?:stop|flood)-color)\s*[:=](?!=)\s*/g;

function colourLiterals(text) {
  return [...text.matchAll(HEX), ...text.matchAll(COLOUR_FUNCTION)];
}

export function cssColours(css) {
  const found = [];
  for (const { property, value, valueIndex } of cssDeclarations(css)) {
    const tokenless = blankNames(value);
    const literals = colourLiterals(tokenless);
    if (CSS_COLOUR_PROPERTY.test(property)) literals.push(...tokenless.matchAll(NAMED));
    for (const literal of literals) found.push({ index: valueIndex + literal.index, value: literal[0] });
  }
  return found;
}

export function scriptColours({ code, strings }) {
  const found = [];
  for (const { start, text } of strings) {
    if (/(?:href=|url\()\s*\{?$/i.test(code.slice(0, start))) continue;
    for (const literal of colourLiterals(blankUrls(text))) {
      found.push({ index: start + 1 + literal.index, value: literal[0] });
    }
  }

  // A named colour is only a colour where a style takes it; "tan" or "gold" elsewhere is a word.
  for (const key of code.matchAll(SCRIPT_COLOUR_KEY)) {
    const from = key.index + key[0].length;
    const to = valueEnd(code, from);
    for (const { start, end, text } of strings) {
      if (start < from || end > to) continue;
      for (const name of blankNames(text).matchAll(NAMED)) {
        found.push({ index: start + 1 + name.index, value: name[0] });
      }
    }
  }

  return found;
}
