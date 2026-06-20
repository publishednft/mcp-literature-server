/**
 * Update Collection Info Tool
 *
 * Dynamically updates getCollectionInfo.ts with new book data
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
}

/**
 * Update collection info with new book data
 */
export async function updateCollectionInfo(
  book: BookData,
  action: 'add' | 'update' | 'remove'
): Promise<void> {
  // In production (Vercel), filesystem is read-only
  // Just log the action without writing
  const isProduction = process.env.NODE_ENV === 'production' || process.env.VERCEL

  if (isProduction) {
    const slug = book.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
    console.log(`📝 Collection info ${action} for ${slug} (production mode - not writing to filesystem)`)
    // In production, collection info is pre-built at deploy time
    return
  }

  const filePath = join(process.cwd(), 'lib/mcp/tools/getCollectionInfo.ts')

  try {
    // Read existing file
    const content = await fs.readFile(filePath, 'utf-8')

    // Generate collection slug from book name
    const slug = book.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    // Create new collection entry
    const newEntry = `  '${slug}': {
    name: '${slug}',
    displayName: '${book.name}',
    description: '${book.description.replace(/'/g, "\\'")}',
    price: {
      duc: '${book.price} DUC',
      usd: '$${book.price} USD'
    },
    features: [
      'EPUB format with AI reading assistant',
      'VR/AR immersive reading',
      '3D book visualization',
      'Permanent NFT ownership',
      'Blockchain verified authenticity'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'Available for purchase',
    paymentMethods: ['Dapper Wallet (credit card via DUC)', 'Flow Wallet (FLOW tokens)']
  },`

    if (action === 'add' || action === 'update') {
      // Check if entry already exists
      const entryRegex = new RegExp(`'${slug}':\\s*\\{[^}]+\\},`, 's')

      if (entryRegex.test(content)) {
        if (action === 'add') {
          console.log(`⚠️ Collection ${slug} already exists, skipping...`)
          return
        }
        // Update existing entry
        const updatedContent = content.replace(entryRegex, newEntry)
        await fs.writeFile(filePath, updatedContent, 'utf-8')
        console.log(`✅ Updated collection: ${slug}`)
      } else {
        // Add new entry before the closing brace of COLLECTIONS
        const collectionsEndRegex = /\n\};/
        const updatedContent = content.replace(
          collectionsEndRegex,
          `\n${newEntry}\n};`
        )
        await fs.writeFile(filePath, updatedContent, 'utf-8')
        console.log(`✅ Added collection: ${slug}`)
      }

      // Also update the enum in the schema
      await updateCollectionEnum(slug, action)

    } else if (action === 'remove') {
      // Remove entry
      const entryRegex = new RegExp(`\\s*'${slug}':\\s*\\{[^}]+\\},?\\n`, 's')
      const updatedContent = content.replace(entryRegex, '')
      await fs.writeFile(filePath, updatedContent, 'utf-8')
      console.log(`🗑️ Removed collection: ${slug}`)

      // Also remove from enum
      await updateCollectionEnum(slug, 'remove')
    }

  } catch (error) {
    console.error('❌ Failed to update collection info:', error)
    throw error
  }
}

/**
 * Update the collection name enum in getCollectionInfo.ts
 */
async function updateCollectionEnum(
  slug: string,
  action: 'add' | 'update' | 'remove'
): Promise<void> {
  const filePath = join(process.cwd(), 'lib/mcp/tools/getCollectionInfo.ts')

  try {
    const content = await fs.readFile(filePath, 'utf-8')

    if (action === 'add' || action === 'update') {
      // Check if slug already exists in enum
      const enumRegex = /collectionName:\s*z\.enum\(\[([^\]]+)\]\)/
      const match = content.match(enumRegex)

      if (match) {
        const enumValues = match[1]

        if (!enumValues.includes(`'${slug}'`)) {
          // Add to enum
          const updatedEnum = enumValues.trim() + `,\n    '${slug}'`
          const updatedContent = content.replace(
            enumRegex,
            `collectionName: z.enum([\n    ${updatedEnum}\n  ])`
          )
          await fs.writeFile(filePath, updatedContent, 'utf-8')
          console.log(`✅ Added ${slug} to collection enum`)
        }
      }
    } else if (action === 'remove') {
      // Remove from enum
      const enumRegex = new RegExp(`\\s*'${slug}',?\\n?`, 'g')
      const updatedContent = content.replace(enumRegex, '')
      await fs.writeFile(filePath, updatedContent, 'utf-8')
      console.log(`🗑️ Removed ${slug} from collection enum`)
    }

  } catch (error) {
    console.error('❌ Failed to update collection enum:', error)
    throw error
  }
}
