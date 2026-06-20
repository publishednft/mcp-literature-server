/**
 * Get Bookmarks Info Tool
 * Returns information about the Published NFT bookmark system
 */

import { z } from 'zod';

export const getBookmarksInfoSchema = z.object({
  topic: z.enum([
    'overview',
    'collectible-bookmarks',
    'reading-bookmarks',
    'how-to-use',
    'staking',
    'rarities'
  ]).optional().describe('Specific bookmark topic to explain')
});

export type GetBookmarksInfoParams = z.infer<typeof getBookmarksInfoSchema>;

interface BookmarkInfo {
  topic: string;
  content: string;
  relatedTopics?: string[];
}

const BOOKMARK_INFO: Record<string, BookmarkInfo> = {
  'overview': {
    topic: 'Bookmark System Overview',
    content: `Published NFT has two types of bookmarks:

**1. Collectible Bookmarks (NFTs)**
- Purchasable digital collectibles that appear on your avatar
- Come in different rarities: Common, Rare, Epic, Legendary
- Bought with PAGE tokens or FLOW
- Can be displayed on your profile avatar (up to 3 at once)
- Limited supply with serial numbers
- Literary-themed designs (Fantasy, Sci-Fi, Classic, Nature, etc.)

**2. Reading Bookmarks (Ebook Positions)**
- Save your reading progress in any ebook
- Works with EPUB reader across all devices
- Store CFI location, page number, and chapter info
- Add personal notes to your bookmarks
- Can be styled with your collectible bookmark designs

**Key Features:**
- Multi-bookmark staking: Stake up to 3 bookmarks on your avatar
- Reading progress sync across devices
- Collectible bookmarks are tradeable NFTs
- Bookmark designs enhance the reading experience`,
    relatedTopics: ['collectible-bookmarks', 'reading-bookmarks', 'staking']
  },

  'collectible-bookmarks': {
    topic: 'Collectible Bookmark NFTs',
    content: `**Collectible Bookmarks** are purchasable NFT decorations for your Published NFT profile.

**Where to Buy:**
- Visit the Decorations Shop at publishednft.io/shop
- Browse available bookmark designs
- Purchase with PAGE tokens

**Rarities & Pricing:**
- Common: 5-10 PAGE tokens
- Rare: 15-25 PAGE tokens
- Epic: 30-50 PAGE tokens
- Legendary: 75-100+ PAGE tokens

**Design Themes:**
- Fantasy: Dragons, castles, magical elements
- Sci-Fi: Spaceships, robots, futuristic designs
- Classic: Victorian, renaissance, literary motifs
- Nature: Forests, flowers, animals
- Horror: Dark themes, gothic elements
- Romance: Hearts, elegant flourishes

**Features:**
- Each has limited max supply
- Unique serial numbers
- Can be displayed on avatar
- Show in ebook reader as your bookmark style
- Tradeable on secondary market`,
    relatedTopics: ['rarities', 'staking', 'how-to-use']
  },

  'reading-bookmarks': {
    topic: 'Ebook Reading Bookmarks',
    content: `**Reading Bookmarks** save your progress while reading ebooks on Published NFT.

**How They Work:**
1. While reading any ebook, tap the bookmark icon
2. Your exact position is saved (EPUB CFI location)
3. Add optional notes to remember context
4. Return to that exact spot anytime

**Saved Information:**
- Book slug/identifier
- EPUB CFI (Content Fragment Identifier)
- Page number (approximate)
- Chapter title
- Your personal notes
- Timestamp

**Custom Styling:**
- If you own collectible bookmarks, they appear as your bookmark style in the reader
- Default system bookmark if no collectibles owned

**Cross-Device Sync:**
- Bookmarks sync to your account
- Continue reading on any device
- Never lose your place again

**Access Your Bookmarks:**
- Profile page → My Bookmarks tab
- Click any bookmark to jump directly to that page`,
    relatedTopics: ['overview', 'collectible-bookmarks', 'how-to-use']
  },

  'how-to-use': {
    topic: 'How to Use Bookmarks',
    content: `**Using Collectible Bookmarks:**

1. **Purchase a Bookmark:**
   - Go to publishednft.io/shop
   - Browse available bookmark designs
   - Click "Buy" and pay with PAGE tokens
   - Bookmark appears in your collection

2. **Display on Avatar (Staking):**
   - Go to Profile → Decorations
   - Select "Bookmarks" tab
   - Choose up to 3 bookmarks to stake
   - They'll appear around your avatar

3. **Use in Ebook Reader:**
   - Open any ebook on Published NFT
   - Your collectible bookmark style shows automatically
   - Tap bookmark icon to save position

**Using Reading Bookmarks:**

1. **Save a Bookmark:**
   - While reading, tap the bookmark icon 📖
   - Optionally add a note
   - Position is automatically saved

2. **View Saved Bookmarks:**
   - Go to Profile → My Bookmarks
   - See all books with saved positions
   - Click to jump to any bookmark

3. **Manage Bookmarks:**
   - Delete old bookmarks
   - Edit notes
   - Sort by date or book`,
    relatedTopics: ['staking', 'reading-bookmarks', 'collectible-bookmarks']
  },

  'staking': {
    topic: 'Multi-Bookmark Staking',
    content: `**Bookmark Staking** lets you display up to 3 collectible bookmarks on your avatar at once.

**How It Works:**
- Each bookmark appears in a different position around your avatar
- Position 1: Bottom-right corner
- Position 2: Bottom-left corner
- Position 3: Top-right corner

**Benefits:**
- Show off your rarest collectibles
- Express your literary personality
- Earn recognition in the community
- Higher rarity bookmarks glow brighter

**How to Stake:**
1. Go to Profile page
2. Click "Decorations" or the gear icon
3. Select "Bookmarks" tab
4. Click "Stake" on bookmarks you want to display
5. Unstake anytime to swap designs

**Staking Rules:**
- Maximum 3 bookmarks staked at once
- Same bookmark can't be staked twice
- Staked bookmarks still appear in your collection
- Can unstake at any time without penalty

**Display Order:**
- Your most recently staked bookmark shows in primary position (bottom-right)
- Order can be customized in settings`,
    relatedTopics: ['collectible-bookmarks', 'how-to-use', 'rarities']
  },

  'rarities': {
    topic: 'Bookmark Rarities',
    content: `**Bookmark Rarity Tiers** determine appearance, supply, and value.

**Common (Gray border glow)**
- Most abundant supply (100-500+)
- Basic designs
- Price: 5-10 PAGE tokens
- Good for getting started

**Rare (Blue border glow)**
- Limited supply (50-100)
- More detailed designs
- Price: 15-25 PAGE tokens
- Special effects on hover

**Epic (Purple border glow)**
- Scarce supply (20-50)
- Elaborate, animated designs
- Price: 30-50 PAGE tokens
- Unique visual effects

**Legendary (Gold border glow)**
- Extremely rare (5-20)
- Most prestigious designs
- Price: 75-100+ PAGE tokens
- Special animations and effects
- Community recognition

**How Rarity Affects Display:**
- Higher rarity = brighter avatar glow
- Legendary bookmarks have special animations
- Rarity shown in profile and community views
- Collectors seek complete rarity sets`,
    relatedTopics: ['collectible-bookmarks', 'staking', 'overview']
  }
};

/**
 * Get bookmarks info tool implementation
 */
export async function handleGetBookmarksInfo(params: GetBookmarksInfoParams) {
  const topic = params.topic || 'overview';

  const info = BOOKMARK_INFO[topic];

  if (!info) {
    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          error: 'Topic not found',
          availableTopics: Object.keys(BOOKMARK_INFO)
        }, null, 2)
      }]
    };
  }

  return {
    content: [{
      type: 'text' as const,
      text: `# ${info.topic}\n\n${info.content}\n\n${info.relatedTopics ? `**Related Topics:** ${info.relatedTopics.join(', ')}` : ''}`
    }]
  };
}
