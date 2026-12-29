/**
 * Strip markdown formatting from text to create clean descriptions
 */
function stripMarkdown(text = '') {
  return text
    .replace(/```[\s\S]*?```/g, ' ')           // Remove code blocks
    .replace(/`([^`]*)`/g, '$1')               // Inline code → just the code text
    .replace(/!\[[^\]]*]\([^)]+\)/g, ' ')      // Remove images entirely
    .replace(/\[([^\]]*)\]\([^)]+\)/g, '$1')   // Links → just the link text
    .replace(/[#>*_~\-]/g, ' ')                // Remove markdown syntax chars
    .replace(/\s+/g, ' ')                      // Collapse whitespace
    .trim();
}

/**
 * Create excerpt from content (first ~160 chars for meta description)
 */
export function createExcerpt(content, maxLength = 160) {
  const cleaned = stripMarkdown(content);
  if (cleaned.length <= maxLength) return cleaned;
  return cleaned.slice(0, maxLength - 3).trim() + '...';
}

/** Mini posts have no title; use a short excerpt so page titles never show the raw slug. */
export function postTitle(post) {
  if (post.data.title) return String(post.data.title);
  if (post.data.type === 'mini') {
    const text = createExcerpt(post.content, 60);
    return text || 'Note';
  }
  return post.slug;
}
