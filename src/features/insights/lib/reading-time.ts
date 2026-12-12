const WORDS_PER_MINUTE = 200;

export function calculateReadingTimeMinutes(mdxSource: string): number {
  const plainText = mdxSource
    // Remove fenced code blocks
    .replace(/```[\s\S]*?```/g, " ")
    // Remove JSX/MDX tags
    .replace(/<[^>]+>/g, " ")
    // Remove Markdown links/images syntax while keeping label
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    // Remove Markdown formatting characters
    .replace(/[#*_`~>|]/g, " ")
    .trim();

  if (!plainText) {
    return 1;
  }

  const wordCount = plainText.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}
