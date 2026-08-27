import { textLine, textWord, anchorWord } from 'crt-terminal';

export const buildLine = (segments) =>
  textLine({
    words: segments.map((seg) =>
      seg.href
        ? anchorWord({ characters: seg.text, href: seg.href })
        : textWord({ characters: seg.text })
    ),
  });