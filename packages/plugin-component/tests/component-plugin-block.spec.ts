import MarkdownIt from 'markdown-it';
import { describe, expect, test } from 'vitest';

import { TAGS_BLOCK, componentPlugin } from '../src/index.js';

import { createBlockTestCases } from './create-block-test-cases.js';

describe('should render html block tags correctly', () => {
  const md = new MarkdownIt({ html: true }).use(componentPlugin);
  const testCases = createBlockTestCases(TAGS_BLOCK);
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

describe('some behaviors of original html block ruler (mainly for coverage purpose)', () => {
  const md = new MarkdownIt({ html: true }).use(componentPlugin);
  describe('those html blocks whose ending tag is not required to be followed with an empty line', () => {
    test('preserves a blank line inside a list item comment', () => {
      const source = '- <!--\n\n  ![hidden](ghost.png)\n  -->\n- next';
      const expected =
        '<ul>\n<li>\n<!--\n\n![hidden](ghost.png)\n-->\n</li>\n<li>next</li>\n</ul>\n';
      expect(md.render(source)).toBe(expected);
    });

    test('ending tag in the same line as starting tag', () => {
      const source = '<pre>foobar</pre>';
      const expected = '<pre>foobar</pre>';
      const rendered = md.render(source);
      expect(rendered).toBe(expected);
    });

    test('ending tag in different line from starting tag', () => {
      const source = '<pre>foobar\n</pre>';
      const expected = '<pre>foobar\n</pre>';
      const rendered = md.render(source);
      expect(rendered).toBe(expected);
    });
  });
});
