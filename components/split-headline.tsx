type Part = { text: string; className?: string };
type Letter = { char: string; className?: string; index: number };

// Time between one letter and the next.
const STAGGER_MS = 25;

// Groups letters into words, so lines only ever break between words.
function toWords(parts: Part[]): Letter[][] {
  const words: Letter[][] = [[]];
  let index = 0;
  for (const { text, className } of parts) {
    for (const char of Array.from(text)) {
      if (char === " ") words.push([]);
      else words[words.length - 1].push({ char, className, index: index++ });
    }
  }
  return words.filter((word) => word.length > 0);
}

/**
 * Headline whose letters rise and fade in one after another.
 * CSS only, so it runs without JavaScript. Visitors who prefer reduced motion
 * see the finished headline, and screen readers get one plain sentence.
 */
export function SplitHeadline({
  parts,
  className,
}: {
  parts: Part[];
  className?: string;
}) {
  return (
    <h1 className={className}>
      <span className="sr-only">{parts.map((part) => part.text).join("")}</span>
      <span aria-hidden="true">
        {toWords(parts).map((word, wordIndex) => (
          <span key={wordIndex}>
            {wordIndex > 0 ? " " : null}
            <span className="inline-block whitespace-nowrap">
              {word.map(({ char, className: tone, index }) => (
                <span
                  key={index}
                  className={`inline-block motion-safe:animate-letter-rise ${tone ?? ""}`}
                  style={{ animationDelay: `${index * STAGGER_MS}ms` }}
                >
                  {char}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </h1>
  );
}
