/**
 * MCP Client Utility
 *
 * Helper functions for updating the MCP knowledge base from anywhere in the app
 */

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
  narrator?: string
  duration?: number
  chapters?: any[]
  audioUrl?: string
  audioChapters?: any[]
}

interface MCPUpdateOptions {
  category?: 'ebook' | 'audiobook' | 'magazine' | 'pass'
  paymentMethods?: string[]
}

/**
 * Add a book to the MCP knowledge base
 */
export async function addBookToMCP(
  book: BookData,
  options: MCPUpdateOptions = {}
): Promise<boolean> {
  try {
    const response = await fetch('/api/mcp/update-book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        book,
        action: 'add',
        ...options
      })
    })

    if (!response.ok) {
      const error = await response.json()
      console.error('Failed to add book to MCP:', error)
      return false
    }

    const result = await response.json()
    console.log('✅ Book added to MCP:', result.bookName)
    return true

  } catch (error) {
    console.error('Error adding book to MCP:', error)
    return false
  }
}

/**
 * Update a book in the MCP knowledge base
 */
export async function updateBookInMCP(
  book: BookData,
  options: MCPUpdateOptions = {}
): Promise<boolean> {
  try {
    const response = await fetch('/api/mcp/update-book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        book,
        action: 'update',
        ...options
      })
    })

    if (!response.ok) {
      const error = await response.json()
      console.error('Failed to update book in MCP:', error)
      return false
    }

    const result = await response.json()
    console.log('✅ Book updated in MCP:', result.bookName)
    return true

  } catch (error) {
    console.error('Error updating book in MCP:', error)
    return false
  }
}

/**
 * Remove a book from the MCP knowledge base
 */
export async function removeBookFromMCP(bookId: number): Promise<boolean> {
  try {
    const response = await fetch('/api/mcp/update-book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        book: { id: bookId },
        action: 'remove'
      })
    })

    if (!response.ok) {
      const error = await response.json()
      console.error('Failed to remove book from MCP:', error)
      return false
    }

    const result = await response.json()
    console.log('🗑️ Book removed from MCP:', result.bookId)
    return true

  } catch (error) {
    console.error('Error removing book from MCP:', error)
    return false
  }
}

/**
 * Check if a book exists in the MCP knowledge base
 */
export async function bookExistsInMCP(bookId: number): Promise<boolean> {
  try {
    const response = await fetch(`/api/mcp/update-book?bookId=${bookId}`)

    if (!response.ok) {
      return false
    }

    const result = await response.json()
    return result.exists || false

  } catch (error) {
    console.error('Error checking book in MCP:', error)
    return false
  }
}

/**
 * Get all books in the MCP knowledge base
 */
export async function getAllBooksInMCP(): Promise<any[]> {
  try {
    const response = await fetch('/api/mcp/update-book')

    if (!response.ok) {
      console.error('Failed to get books from MCP')
      return []
    }

    const result = await response.json()
    return result.books || []

  } catch (error) {
    console.error('Error getting books from MCP:', error)
    return []
  }
}

/**
 * Sync multiple books at once
 */
export async function syncBooksToMCP(
  books: BookData[],
  options: MCPUpdateOptions = {}
): Promise<{ success: number; failed: number }> {
  let success = 0
  let failed = 0

  for (const book of books) {
    const result = await addBookToMCP(book, options)
    if (result) {
      success++
    } else {
      failed++
    }

    // Add small delay to avoid overwhelming the server
    await new Promise(resolve => setTimeout(resolve, 100))
  }

  console.log(`📊 MCP Sync Complete: ${success} success, ${failed} failed`)
  return { success, failed }
}

/**
 * React hook for MCP book updates (optional)
 */
export function useMCPBookUpdate() {
  const addBook = async (book: BookData, options?: MCPUpdateOptions) => {
    return addBookToMCP(book, options)
  }

  const updateBook = async (book: BookData, options?: MCPUpdateOptions) => {
    return updateBookInMCP(book, options)
  }

  const removeBook = async (bookId: number) => {
    return removeBookFromMCP(bookId)
  }

  const checkBook = async (bookId: number) => {
    return bookExistsInMCP(bookId)
  }

  return {
    addBook,
    updateBook,
    removeBook,
    checkBook
  }
}
