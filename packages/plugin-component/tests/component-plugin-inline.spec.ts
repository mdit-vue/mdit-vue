import MarkdownIt from 'markdown-it';
import { describe, expect, test } from 'vitest';

import {
  TAGS_BLOCK,
  TAGS_INLINE,
  TAGS_VUE_RESERVED,
  componentPlugin,
} from '../src/index.js';

import { createInlineTestCases } from './create-inline-test-cases.js';

const forceNonInlineTags = [...TAGS_VUE_RESERVED, ...TAGS_BLOCK, 'script'];
const inlineTags = TAGS_INLINE.filter(
  (item) => !forceNonInlineTags.includes(item),
);

describe('should render html inline tags correctly', () => {
  const md = new MarkdownIt({ html: true }).use(componentPlugin);
  const testCases = createInlineTestCases(inlineTags);
  testCases.forEach(({ name, cases }) => {
    describe(name, () => {
      cases.forEach(([source, expected], index) => {
        test(`case ${index}`, () => {
          const rendered = md.render(source);
          expect(rendered).toBe(expected);
        });
      });
    });
  });
});

test('should render invalid html inline tags correctly', () => {
  const md = new MarkdownIt({ html: true }).use(componentPlugin);

  const source = ['<1 />', '<中文 />', '<@foo />'].join('\n\n');
  const expected =
    ['&lt;1 /&gt;', '&lt;中文 /&gt;', '&lt;@foo /&gt;']
      .map((item) => `<p>${item}</p>`)
      .join('\n') + '\n';

  const rendered = md.render(source);
  expect(rendered).toBe(expected);
});

test('should not backtrack exponentially on non-ascii spaces in tags', () => {
  const md = new MarkdownIt({ html: true }).use(componentPlugin);
  const source = 'text <b' + ' a=x\u00A0y'.repeat(24) + ' zz=foo=bar>';
  const start = performance.now();
  md.render(source);
  expect(performance.now() - start).toBeLessThan(500);
});
