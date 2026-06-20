/**
 * Get Decorations Info Tool
 * Returns information about the Published NFT avatar decoration system
 */

import { z } from 'zod';

export const getDecorationsInfoSchema = z.object({
  topic: z.enum([
    'overview',
    'avatar-frames',
    'stamps',
    'spines',
    'bookplates',
    'shop',
    'equipping',
    'rarities'
  ]).optional().describe('Specific decoration topic to explain')
});

export type GetDecorationsInfoParams = z.infer<typeof getDecorationsInfoSchema>;

interface DecorationInfo {
  topic: string;
  content: string;
  relatedTopics?: string[];
}

const DECORATION_INFO: Record<string, DecorationInfo> = {
  'overview': {
    topic: 'Avatar Decorations Overview',
    content: `**Avatar Decorations** are NFT collectibles that customize your Published NFT profile appearance.

**Decoration Types:**

1. **Avatar Frames** 🖼️
   - Decorative borders around your profile picture
   - Range from simple to elaborate designs
   - Most visible decoration type

2. **Bookmarks** 🔖
   - Show up to 3 bookmarks around your avatar
   - Different positions: bottom-right, bottom-left, top-right
   - Also used as reading position markers in ebooks

3. **Stamps** ✓
   - Verification and achievement badges
   - Show special status (verified creator, early adopter, etc.)
   - Appear as small badges on your profile

4. **Book Spines** 📚
   - Customize how your books appear on shelves
   - Apply unique spine designs to owned books
   - Visible in your library and marketplace

5. **Bookplates** 🏷️
   - "Ex Libris" style ownership marks
   - Appear inside your owned books
   - Personalize your digital library

**Key Features:**
- All decorations are NFTs on Flow blockchain
- Purchase with PAGE tokens
- Mix and match different types
- Trade on secondary market
- Limited supply creates collectibility`,
    relatedTopics: ['avatar-frames', 'stamps', 'shop', 'rarities']
  },

  'avatar-frames': {
    topic: 'Avatar Frames',
    content: `**Avatar Frames** are decorative borders that surround your profile picture.

**How They Work:**
- Frame overlays your profile photo
- Creates glowing border effect based on rarity
- Visible everywhere your avatar appears:
  - Profile page
  - Comments and posts
  - Marketplace listings
  - Leaderboards
  - Community features

**Frame Styles:**
- **Literary Classics**: Elegant, book-inspired borders
- **Fantasy**: Magical effects, crystals, flames
- **Sci-Fi**: Tech borders, holographic effects
- **Nature**: Vines, flowers, natural elements
- **Celestial**: Stars, moons, cosmic themes
- **Gothic**: Dark, mysterious frames

**Rarity Effects:**
- Common: Subtle border glow
- Rare: Blue-tinted pulsing glow
- Epic: Purple animated border
- Legendary: Gold border with special effects

**How to Equip:**
1. Go to Profile → Decorations
2. Select "Avatar Frames" tab
3. Click on frame to equip
4. Only one frame active at a time`,
    relatedTopics: ['equipping', 'rarities', 'shop']
  },

  'stamps': {
    topic: 'Profile Stamps',
    content: `**Profile Stamps** are badge-like decorations that show achievements and status.

**Types of Stamps:**

**Achievement Stamps:**
- Early Adopter: For early platform users
- Bookworm: Read X number of books
- Collector: Own X number of NFTs
- Community Star: Active community member

**Verification Stamps:**
- Verified Creator: For published authors
- Genesis Pass Holder: Premium member badge
- Top Contributor: Community contributions

**Special Event Stamps:**
- Limited edition event badges
- Seasonal collection stamps
- Partnership stamps

**Display Locations:**
- Small badge on avatar corner
- Profile page badges section
- Creator verification marks
- Community leaderboards

**How to Earn Stamps:**
- Some are purchasable in shop
- Others earned through achievements
- Special stamps from events
- Genesis Pass includes exclusive stamps`,
    relatedTopics: ['overview', 'equipping', 'shop']
  },

  'spines': {
    topic: 'Book Spine Decorations',
    content: `**Book Spines** customize how your books appear in your library and on virtual shelves.

**What They Do:**
- Change the appearance of book spines in your library
- Apply custom textures, colors, and designs
- Make your collection unique and personalized

**Spine Styles:**
- **Leather**: Classic leather-bound look
- **Gold Foil**: Luxurious embossed spines
- **Vintage**: Aged, antique appearance
- **Modern**: Clean, contemporary designs
- **Fantasy**: Magical, glowing effects
- **Handcrafted**: Artisanal book binding styles

**Where Spines Appear:**
- Your personal library shelf view
- 3D book visualization
- VR/AR reading environments
- Profile "My Books" section

**Applying Spines:**
1. Go to Profile → My Books
2. Select a book you own
3. Click "Customize" or decoration icon
4. Choose spine from your collection
5. Different spines for different books allowed`,
    relatedTopics: ['bookplates', 'shop', 'equipping']
  },

  'bookplates': {
    topic: 'Digital Bookplates',
    content: `**Bookplates** are "Ex Libris" ownership marks inside your digital books.

**Traditional Inspiration:**
- Based on physical book ownership labels
- "Ex Libris" means "From the Library of..."
- Historical way to mark book ownership

**Digital Bookplate Features:**
- Appears on first page of your owned books
- Shows your name/wallet address
- Custom designs and artwork
- Proves authentic NFT ownership

**Bookplate Designs:**
- **Classic**: Traditional Ex Libris style
- **Ornate**: Detailed Victorian borders
- **Minimalist**: Clean, modern ownership marks
- **Artistic**: Illustrated scenes
- **Personalized**: Custom text and images

**Where They Appear:**
- Inside front cover of ebooks
- "About This Book" section
- Ownership verification page
- Export/download includes bookplate

**Collecting Bookplates:**
- Purchase in decoration shop
- Some exclusive to Genesis Pass holders
- Limited editions for special releases
- Artist collaboration bookplates`,
    relatedTopics: ['spines', 'overview', 'shop']
  },

  'shop': {
    topic: 'Decorations Shop',
    content: `**The Decorations Shop** is where you purchase avatar decorations and collectibles.

**Location:** publishednft.io/shop

**What's Available:**
- Avatar Frames
- Collectible Bookmarks
- Profile Stamps
- Book Spines
- Bookplates
- Limited Edition Items

**Payment Methods:**
- **PAGE Tokens**: Primary currency
- **FLOW**: Some items accept FLOW
- Prices vary by rarity and type

**Shop Features:**
- Filter by decoration type
- Sort by price, rarity, or newest
- See remaining supply
- Featured/sale items highlighted
- Preview how items look on your avatar

**Price Ranges (PAGE tokens):**
- Common Items: 5-15 PAGE
- Rare Items: 20-40 PAGE
- Epic Items: 50-80 PAGE
- Legendary Items: 100-200+ PAGE

**Special Sales:**
- Weekly featured items with discounts
- Seasonal limited editions
- Holiday themed decorations
- Community voted designs

**Earning PAGE Tokens:**
- Purchase directly
- Community activities
- Reading rewards
- Trading on marketplace`,
    relatedTopics: ['overview', 'rarities', 'equipping']
  },

  'equipping': {
    topic: 'Equipping Decorations',
    content: `**Equipping Decorations** is how you apply owned items to your profile.

**Access Decoration Settings:**
1. Go to your Profile page
2. Click the gear/settings icon near your avatar
3. Or click "Decorations" tab
4. Select decoration category

**Equipping by Type:**

**Avatar Frames:**
- One frame active at a time
- Click frame to preview
- "Equip" button to apply
- "Unequip" to remove

**Bookmarks (Multi-Stake):**
- Up to 3 bookmarks simultaneously
- Click "Stake" on each bookmark
- Choose position (auto or manual)
- "Unstake" to remove

**Stamps:**
- Multiple stamps can show
- Toggle each stamp on/off
- Prioritize display order

**Book Decorations (Spines/Bookplates):**
- Applied per-book basis
- Go to "My Books" section
- Select book → Customize
- Choose from owned decorations

**Tips:**
- Preview before equipping
- Mix different rarity levels
- Coordinate decoration themes
- Save favorite combinations`,
    relatedTopics: ['avatar-frames', 'shop', 'overview']
  },

  'rarities': {
    topic: 'Decoration Rarities',
    content: `**Rarity System** determines decoration value, appearance, and supply.

**Rarity Tiers:**

**Common (White/Gray)**
- Highest supply (100-500+)
- Basic designs
- Subtle visual effects
- Affordable entry point
- Good for mixing with rarer items

**Rare (Blue)**
- Medium supply (50-100)
- Enhanced designs
- Blue glow effects
- Moderate pricing
- Popular collector tier

**Epic (Purple)**
- Limited supply (20-50)
- Elaborate artwork
- Purple glow and animations
- Higher prices
- Sought after by collectors

**Legendary (Gold)**
- Very scarce (5-20)
- Most elaborate designs
- Gold glow with special animations
- Premium pricing
- Status symbols in community
- Often from special events

**How Rarity Affects Items:**

1. **Visual Impact:**
   - Brighter glows at higher rarities
   - More animations and effects
   - Larger/more detailed designs

2. **Supply & Value:**
   - Lower supply = higher value
   - Legendary items appreciate most
   - Track floor prices on marketplace

3. **Community Recognition:**
   - Legendary holders get recognition
   - Rarity visible on profiles
   - Leaderboards track rare collections`,
    relatedTopics: ['shop', 'overview', 'avatar-frames']
  }
};

/**
 * Get decorations info tool implementation
 */
export async function handleGetDecorationsInfo(params: GetDecorationsInfoParams) {
  const topic = params.topic || 'overview';

  const info = DECORATION_INFO[topic];

  if (!info) {
    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          error: 'Topic not found',
          availableTopics: Object.keys(DECORATION_INFO)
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
