// Forked and modified from 'markdown-it/lib/common/html_re.js'

// Regexps to match html elements

// MODIFIED: Support `@` as the first char of attr name
const attr_name = '[a-zA-Z_:@][a-zA-Z0-9:._-]*';

const unquoted = '[^"\'=<>`\\x00-\\x20]+';
const single_quoted = "'[^']*'";
const double_quoted = '"[^"]*"';

const attr_value =
  '(?:' + unquoted + '|' + single_quoted + '|' + double_quoted + ')';

// MODIFIED: Only allow ASCII whitespace between attributes, matching the
// markdown-it fix for GHSA-j5w4-mvg7-mr9m. `\s` also matches non-ASCII
// spaces (e.g. U+00A0) which the unquoted value matches too, causing
// exponential backtracking on unterminated tags.
const ws = '[ \\t\\n\\r]';

const attribute =
  '(?:' +
  ws +
  '+' +
  attr_name +
  '(?:' +
  ws +
  '*=' +
  ws +
  '*' +
  attr_value +
  ')?)';

const open_tag = '<[A-Za-z][A-Za-z0-9\\-]*' + attribute + '*' + ws + '*\\/?>';

const close_tag = '<\\/[A-Za-z][A-Za-z0-9\\-]*' + ws + '*>';
const comment = '<!---->|<!--(?:-?[^>-])(?:-?[^-])*-->';
const processing = '<[?][\\s\\S]*?[?]>';
const declaration = '<![A-Z]+\\s+[^>]*>';
const cdata = '<!\\[CDATA\\[[\\s\\S]*?\\]\\]>';

export const HTML_TAG_RE = new RegExp(
  '^(?:' +
    open_tag +
    '|' +
    close_tag +
    '|' +
    comment +
    '|' +
    processing +
    '|' +
    declaration +
    '|' +
    cdata +
    ')',
);

export const HTML_OPEN_CLOSE_TAG_RE = new RegExp(
  '^(?:' + open_tag + '|' + close_tag + ')',
);

// ADDED: To match self-closing HTML tags
export const HTML_SELF_CLOSING_TAG_RE = new RegExp(
  '^<[A-Za-z][A-Za-z0-9\\-]*' + attribute + '*' + ws + '*\\/>',
);

// ADDED: To match open and close HTML tags in the same line
export const HTML_OPEN_AND_CLOSE_TAG_IN_THE_SAME_LINE_RE = new RegExp(
  '^<([A-Za-z][A-Za-z0-9\\-]*)' +
    attribute +
    '*' +
    ws +
    '*>.*<\\/\\1' +
    ws +
    '*>',
);
