/**
 * Search Documentation Tool
 * Searches across all Published NFT documentation
 */

import { z } from 'zod';
import { MarkdownDocument } from '../utils/markdownParser';
import { searchDocuments } from '../utils/searchIndex';

export const searchDocumentationSchema = z.object({
  query: z.string().describe('Search query for documentation'),
  category: z.enum(['flow', 'nft', 'pricing', 'technical', 'general'])
    .optional()
    .describe('Optional category filter for more targeted results')
});

export type SearchDocumentationParams = z.infer<typeof searchDocumentationSchema>;

/**
 * Search documentation tool implementation
 */
export async function handleSearchDocumentation(
  params: SearchDocumentationParams,
  documents: MarkdownDocument[]
) {
  const { query, category } = params;

  // Search documents
  const results = searchDocuments(documents, query, {
    limit: 3,
    category
  });

  if (results.length === 0) {
    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          query,
          category,
          results: [],
          message: 'No matching documentation found. Try rephrasing your query or removing category filter.',
          suggestion: 'Check Published NFT documentation at /docs/ for more information.'
        }, null, 2)
      }]
    };
  }

  // Format results for Cindy
  const formattedResults = results.map(r => ({
    document: r.document,
    title: r.title,
    excerpt: r.excerpt,
    relevance: r.relevance
  }));

  return {
    content: [{
      type: 'text' as const,
      text: JSON.stringify({
        query,
        category,
        resultsCount: results.length,
        results: formattedResults,
        source: 'Published NFT Documentation'
      }, null, 2)
    }]
  };
}
