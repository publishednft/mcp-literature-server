/**
 * Search Index Utilities
 * Simple text search across documentation with keyword matching
 */

import { MarkdownDocument, extractExcerpt } from './markdownParser';

export interface SearchResult {
  document: string;
  title: string;
  excerpt: string;
  relevance: number;
  matchCount: number;
}

/**
 * Search documents for a query string
 * Returns top N most relevant results
 */
export function searchDocuments(
  documents: MarkdownDocument[],
  query: string,
  options: {
    limit?: number;
    category?: string;
  } = {}
): SearchResult[] {
  const { limit = 3, category } = options;

  // Normalize query
  const queryLower = query.toLowerCase();
  const queryTerms = queryLower.split(/\s+/).filter(t => t.length > 2);

  const results: SearchResult[] = [];

  for (const doc of documents) {
    // Skip if category filter doesn't match
    if (category && !doc.path.toLowerCase().includes(category.toLowerCase())) {
      continue;
    }

    const contentLower = doc.content.toLowerCase();
    const titleLower = (doc.title || '').toLowerCase();

    // Count keyword matches
    let matchCount = 0;
    let relevance = 0;
    let firstMatchIndex = -1;

    for (const term of queryTerms) {
      // Title matches are weighted higher
      if (titleLower.includes(term)) {
        matchCount += 3;
        relevance += 10;
      }

      // Content matches
      const matches = contentLower.split(term).length - 1;
      if (matches > 0) {
        matchCount += matches;
        relevance += matches * 2;

        if (firstMatchIndex === -1) {
          firstMatchIndex = contentLower.indexOf(term);
        }
      }
    }

    // Skip documents with no matches
    if (matchCount === 0) continue;

    // Boost relevance for documents with all query terms
    const hasAllTerms = queryTerms.every(term => contentLower.includes(term));
    if (hasAllTerms) {
      relevance += 20;
    }

    // Extract relevant excerpt
    const excerpt = firstMatchIndex > -1
      ? extractExcerpt(doc.content, firstMatchIndex, 300)
      : doc.content.substring(0, 300) + '...';

    results.push({
      document: doc.filename,
      title: doc.title || doc.filename,
      excerpt,
      relevance,
      matchCount
    });
  }

  // Sort by relevance (descending)
  results.sort((a, b) => b.relevance - a.relevance);

  // Return top N results
  return results.slice(0, limit);
}

/**
 * Search for specific categories
 */
export const CATEGORIES = {
  flow: ['flow', 'blockchain', 'cadence', 'fcl', 'testnet', 'mainnet'],
  nft: ['nft', 'genesis', 'boast', 'jeweled', 'syllables', 'pride', 'prejudice', 'collection'],
  pricing: ['price', 'cost', 'duc', 'flow token', 'payment', 'purchase'],
  technical: ['error', 'troubleshoot', 'debug', 'fix', 'issue', 'problem'],
  general: []
} as const;

/**
 * Get category keywords for enhanced search
 */
export function getCategoryKeywords(category?: string): string[] {
  if (!category) return [];

  const cat = category.toLowerCase() as keyof typeof CATEGORIES;
  return [...(CATEGORIES[cat] || [])];
}
