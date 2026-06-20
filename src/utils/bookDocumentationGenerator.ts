/**
 * Book Documentation Generator for MCP Knowledge Base
 *
 * Generates markdown documentation files for books that Cindy AI can search
 */

import { promises as fs } from 'fs'
import { join } from 'path'

interface BookData {
  id: number
  name: string
  author?: string
  description: string
  price: number
  genre?: string
  rarity?: string
  thumbnail: string
  descriptionPath?: string
  hasDescriptionPage?: boolean
  rating?: number
  reviews?: number
  narrator?: string // For audiobooks
  duration?: number // For audiobooks (seconds)
  chapters?: any[]
  audioUrl?: string
  audioChapters?: any[]
}

interface GenerationOptions {
  category?: 'ebook' | 'audiobook' | 'magazine' | 'pass'
  paymentMethods?: string[]
}

/**
 * Generate markdown documentation for a book
 */
export async function generateBookDocumentation(
  book: BookData,
  options: GenerationOptions = {}
): Promise<string> {
  const {
    category = 'ebook',
    paymentMethods = ['Dapper Wallet (DUC)', 'Flow Wallet (FLOW)']
  } = options

  // Format duration for audiobooks
  const formatDuration = (seconds?: number): string => {
    if (!seconds) return 'N/A'
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    return `${hours}h ${minutes}m`
  }

  // Generate markdown content
  const markdown = `# ${book.name}

**Author**: ${book.author || 'Unknown'}
**Genre**: ${book.genre || 'Fiction'}
**Rarity**: ${book.rarity || 'Common'}
**Price**: ${book.price} ${book.price === 0 ? '(Free)' : 'DUC'}
**Type**: ${category}
${book.narrator ? `**Narrator**: ${book.narrator}` : ''}
${book.duration ? `**Duration**: ${formatDuration(book.duration)}` : ''}

## Description

${book.description}

## Details

- **Book ID**: ${book.id}
- **Cover Image**: ${book.thumbnail}
${book.hasDescriptionPage ? `- **Description Page**: https://publishednft.io${book.descriptionPath}` : ''}
${book.rating ? `- **Rating**: ${book.rating}/5 (${book.reviews || 0} reviews)` : ''}
${book.chapters && book.chapters.length > 0 ? `- **Chapters**: ${book.chapters.length}` : ''}

## Purchase Information

**Available for purchase on Published NFT Marketplace**

- **Price**: ${book.price === 0 ? 'Free' : `${book.price} DUC`}
- **Payment Methods**: ${paymentMethods.join(', ')}
${book.hasDescriptionPage ? `- **Purchase URL**: https://publishednft.io${book.descriptionPath}` : ''}

## Format

- ${category === 'ebook' ? 'EPUB format with EPUB reader' : category === 'audiobook' ? 'Audio chapters with interactive player' : category === 'magazine' ? 'Interactive digital magazine' : 'NFT Pass'}
- AI reading assistant (for text content)
- VR/AR immersive reading (Genesis Pass required)
- 3D book visualization

## NFT Features

- **Blockchain**: Flow (testnet)
- **Standard**: NonFungibleToken + MetadataViews
- **Permanent Ownership**: On-chain NFT ownership
- **Transferable**: Can be traded on marketplace
- **Collectible**: ${book.rarity || 'Common'} rarity tier

${book.audioUrl ? `## Audio Content\n\n- **Audiobook Available**: Yes\n- **Format**: MP3 chapters\n- **Narrator**: ${book.narrator}\n- **Total Duration**: ${formatDuration(book.duration)}` : ''}

${book.chapters && book.chapters.length > 0 ? `## Chapters\n\n${book.chapters.map((ch: any, i: number) => `${i + 1}. ${ch.title || `Chapter ${ch.id}`} (${Math.floor(ch.duration / 60)} min)`).join('\n')}` : ''}

## Keywords

${book.name}, ${book.author}, ${book.genre}, ${category}, NFT, Flow blockchain, ebook, digital book, Published NFT, ${book.rarity}, marketplace

---

*Last Updated: ${new Date().toISOString().split('T')[0]}*
*Category: books*
*Searchable: yes*
`

  // In production (Vercel), filesystem is read-only
  // Just return the generated markdown content without writing
  const isProduction = process.env.NODE_ENV === 'production' || process.env.VERCEL

  if (isProduction) {
    console.log(`📝 Generated documentation for ${book.name} (production mode - not writing to filesystem)`)
    // In production, we just log that documentation was generated
    // The MCP server uses pre-built documentation
    return `book-${book.id}.md`
  }

  // In development, write to file
  const docsDir = join(process.cwd(), 'lib/mcp/docs/books')
  const filePath = join(docsDir, `book-${book.id}.md`)

  try {
    // Ensure directory exists
    await fs.mkdir(docsDir, { recursive: true })

    // Write markdown file
    await fs.writeFile(filePath, markdown, 'utf-8')

    console.log(`✅ Generated documentation: ${filePath}`)
    return filePath

  } catch (error) {
    // In production this might fail - that's OK
    console.warn(`⚠️ Could not write documentation for ${book.name} (read-only filesystem)`)
    return `book-${book.id}.md`
  }
}

/**
 * Remove book documentation
 */
export async function removeBookDocumentation(bookId: number): Promise<void> {
  const docsDir = join(process.cwd(), 'lib/mcp/docs/books')
  const filePath = join(docsDir, `book-${bookId}.md`)

  try {
    await fs.unlink(filePath)
    console.log(`🗑️ Removed documentation: ${filePath}`)
  } catch (error) {
    console.error(`❌ Failed to remove documentation for book ${bookId}:`, error)
    throw error
  }
}

/**
 * Update existing book documentation
 */
export async function updateBookDocumentation(
  book: BookData,
  options: GenerationOptions = {}
): Promise<string> {
  // Just regenerate the file (overwrites existing)
  return generateBookDocumentation(book, options)
}
