/**
 * Markdown Parser Utilities
 * Reads and parses markdown files from the Published NFT documentation
 */

import { readFile, readdir } from 'fs/promises';
import { join, extname } from 'path';

export interface MarkdownDocument {
  path: string;
  filename: string;
  content: string;
  title?: string;
  sections: string[];
}

/**
 * Read and parse a markdown file
 */
export async function parseMarkdownFile(filePath: string): Promise<MarkdownDocument> {
  const content = await readFile(filePath, 'utf-8');
  const filename = filePath.split('/').pop() || '';

  // Extract title from first heading
  const titleMatch = content.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1] : filename.replace('.md', '');

  // Split into sections by headings
  const sections = content.split(/^#{1,6}\s+/m).filter(s => s.trim());

  return {
    path: filePath,
    filename,
    content,
    title,
    sections
  };
}

/**
 * Get all markdown files from a directory recursively
 */
export async function getMarkdownFiles(dirPath: string): Promise<string[]> {
  const files: string[] = [];

  try {
    const entries = await readdir(dirPath, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = join(dirPath, entry.name);

      if (entry.isDirectory()) {
        // Recursively search subdirectories
        const subFiles = await getMarkdownFiles(fullPath);
        files.push(...subFiles);
      } else if (entry.isFile() && extname(entry.name) === '.md') {
        files.push(fullPath);
      }
    }
  } catch (error) {
    console.error(`Error reading directory ${dirPath}:`, error);
  }

  return files;
}

/**
 * Load all documentation files into memory
 */
export async function loadAllDocumentation(docsPath: string, claudePath: string): Promise<MarkdownDocument[]> {
  const documents: MarkdownDocument[] = [];

  // Load CLAUDE.md
  try {
    const claudeDoc = await parseMarkdownFile(claudePath);
    documents.push(claudeDoc);
  } catch (error) {
    console.error('Error loading CLAUDE.md:', error);
  }

  // Load all markdown files from docs folder
  try {
    const markdownFiles = await getMarkdownFiles(docsPath);

    for (const filePath of markdownFiles) {
      try {
        const doc = await parseMarkdownFile(filePath);
        documents.push(doc);
      } catch (error) {
        console.error(`Error loading ${filePath}:`, error);
      }
    }
  } catch (error) {
    console.error('Error loading documentation:', error);
  }

  console.log(`📚 Loaded ${documents.length} documentation files`);
  return documents;
}

/**
 * Extract relevant excerpt around a match
 */
export function extractExcerpt(content: string, matchIndex: number, contextSize: number = 200): string {
  const start = Math.max(0, matchIndex - contextSize);
  const end = Math.min(content.length, matchIndex + contextSize);

  let excerpt = content.substring(start, end);

  // Add ellipsis if truncated
  if (start > 0) excerpt = '...' + excerpt;
  if (end < content.length) excerpt = excerpt + '...';

  return excerpt.trim();
}
