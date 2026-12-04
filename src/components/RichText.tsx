import { Fragment } from 'react';

interface RichTextProps {
  text: string;
}

const PLACEHOLDER_REGEX =
  /(\[(?:PLACEHOLDER:[^\]]+|Joining Year[^\]]+|Previous [^\]]+)\])/g;

/**
 * Highlights [PLACEHOLDER: ...] and bracketed template markers so
 * unfilled fields remain visually distinct until replaced.
 */
export function RichText({ text }: RichTextProps) {
  const parts = text.split(PLACEHOLDER_REGEX);

  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('[') && part.endsWith(']') ? (
          <span key={index} className="placeholder-mark">
            {part}
          </span>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
