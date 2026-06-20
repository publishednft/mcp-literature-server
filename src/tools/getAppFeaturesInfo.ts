/**
 * Get App Features Info Tool
 * Returns information about Published NFT app features and functionality
 */

import { z } from 'zod';

export const getAppFeaturesInfoSchema = z.object({
  topic: z.enum([
    'overview',
    'ai-tools',
    'epub-reader',
    'audiobooks',
    'vr-ar',
    'marketplace',
    'profile',
    'wallet',
    'community',
    'creators'
  ]).optional().describe('Specific app feature topic to explain')
});

export type GetAppFeaturesInfoParams = z.infer<typeof getAppFeaturesInfoSchema>;

interface AppFeatureInfo {
  topic: string;
  content: string;
  relatedTopics?: string[];
}

const APP_FEATURES_INFO: Record<string, AppFeatureInfo> = {
  'overview': {
    topic: 'Published NFT App Overview',
    content: `**Published NFT** is a digital bookstore and NFT marketplace built on the Flow blockchain.

**Core Features:**

1. **Digital Bookstore**
   - Browse and purchase ebooks, audiobooks, and magazines
   - Read directly in the browser with our EPUB reader
   - Listen to audiobooks with built-in player
   - Own your books as NFTs on Flow blockchain

2. **NFT Marketplace**
   - Buy, sell, and trade book NFTs
   - Limited edition collections
   - Secondary market trading
   - Creator royalties built-in

3. **AI-Powered Tools**
   - Generate book covers with AI
   - Create children's storybooks
   - AI reading assistant for comprehension
   - Character analysis and study guides

4. **Immersive Reading**
   - VR/AR book reading (WebXR)
   - 3D book visualization
   - Interactive page turning
   - Multiple reading environments

5. **Community Features**
   - User profiles with decorations
   - Bookmarks and reading progress
   - Leaderboards and achievements
   - Social sharing

**Payment Methods:**
- FLOW tokens (crypto)
- DapperUtilityCoin (DUC) with credit cards
- PAGE tokens for decorations

**Supported Wallets:**
- Dapper Wallet (credit card support)
- Flow Wallet
- Lilico Wallet`,
    relatedTopics: ['marketplace', 'epub-reader', 'ai-tools', 'wallet']
  },

  'ai-tools': {
    topic: 'AI-Powered Tools',
    content: `**AI Tools** enhance your reading and creation experience on Published NFT.

**Available AI Features:**

**1. AI Cover Generator**
- Create professional book covers with text prompts
- Multiple art styles (fantasy, sci-fi, romance, etc.)
- Custom dimensions for different book formats
- Pay with Genesis Pass benefits or PAGE tokens
- Powered by Google Gemini

**2. AI Storybook Creator**
- Generate illustrated children's storybooks
- AI writes story and creates images for each page
- Multiple page counts (5-15 pages)
- Download as PDF or mint as NFT
- Perfect for personalized gifts

**3. AI Reading Assistant**
- Summarize chapters and content
- Ask questions about what you're reading
- Generate flashcards for studying
- Create study guides with vocabulary
- Character analysis and themes
- Explain complex concepts

**Access AI Tools:**
- Navigate to /ai-tools in the app
- Genesis Pass holders get free daily uses
- Others pay with PAGE tokens per use

**Models Used:**
- Google Gemini for image generation
- Claude/Anthropic for text analysis
- Custom prompts optimized for books`,
    relatedTopics: ['overview', 'epub-reader', 'creators']
  },

  'epub-reader': {
    topic: 'EPUB Reader Features',
    content: `**EPUB Reader** is our built-in ebook reader for all your digital books.

**Core Reading Features:**
- Clean, distraction-free reading interface
- Page navigation (swipe, tap, or buttons)
- Table of contents navigation
- Search within book
- Progress tracking (percentage and page)

**Customization Options:**
- Font size adjustment (small to extra large)
- Multiple font families
- Theme switching (light, dark, sepia)
- Line spacing control
- Margin adjustments

**Bookmarking System:**
- Save your reading position
- Add notes to bookmarks
- View all bookmarks in profile
- Sync across devices
- Jump to any saved position

**Text-to-Speech:**
- Listen to any ebook
- Adjustable reading speed
- Multiple voice options
- Follow along highlighting
- Background playback

**AI Reading Assistant:**
- Click sparkles icon in reader
- Summarize current content
- Ask questions about the text
- Generate study materials
- Analyze characters and themes

**Accessibility:**
- Screen reader compatible
- Keyboard navigation
- High contrast themes
- Adjustable font sizes`,
    relatedTopics: ['audiobooks', 'ai-tools', 'overview']
  },

  'audiobooks': {
    topic: 'Audiobook Features',
    content: `**Audiobooks** on Published NFT provide high-quality narrated listening experiences.

**Player Features:**
- Professional narration
- Background playback
- Sleep timer
- Playback speed control (0.5x - 2x)
- Chapter navigation
- Skip forward/backward (15 seconds)

**Available Audiobooks:**
- Classic literature (Pride & Prejudice, Frankenstein, etc.)
- Public domain works with AI narration
- Original creator audiobooks
- Multi-voice productions

**Library Integration:**
- All audiobooks appear in your library
- Track listening progress
- Resume where you left off
- Download for offline listening (coming soon)

**Audiobook NFTs:**
- Own audiobooks as NFTs
- Limited edition releases
- Resell on secondary market
- Support creators directly

**How to Listen:**
1. Go to Audiobooks section
2. Select an audiobook
3. Click Play button
4. Use controls for navigation
5. Adjust settings as needed

**Audio Quality:**
- High-quality MP3 streaming
- Clear narration
- Background music where appropriate
- Chapter markers for navigation`,
    relatedTopics: ['epub-reader', 'marketplace', 'overview']
  },

  'vr-ar': {
    topic: 'VR/AR Immersive Reading',
    content: `**VR/AR Immersive Reading** lets you experience books in virtual and augmented reality.

**Supported Devices:**

**VR Headsets:**
- Meta Quest 2/3/Pro
- Apple Vision Pro
- HTC Vive
- Valve Index

**AR Devices:**
- iPhone (iOS 17+)
- Android ARCore devices
- iPad Pro with LiDAR

**Features:**

**VR Mode:**
- Hold 3D books in virtual space
- Natural hand tracking gestures
- Multiple reading environments
- Virtual library experience
- Immersive page turning

**AR Mode:**
- Place books in your real environment
- See 3D book covers in your space
- Natural lighting integration
- Walk around virtual books

**Hand Gestures:**
- Right pinch: Turn page forward
- Left pinch: Turn page backward
- Point and click: Open/close book
- Grab: Reposition book in space

**Environments:**
- Virtual library setting
- Cozy reading room
- Space station
- Forest clearing
- Beach sunset

**How to Access:**
1. Open a book on Published NFT
2. Click VR/AR toggle button
3. Put on headset or enable AR
4. Enter immersive mode
5. Use gestures to read

**Requirements:**
- WebXR compatible browser
- HTTPS connection
- Compatible headset or device`,
    relatedTopics: ['epub-reader', 'overview']
  },

  'marketplace': {
    topic: 'NFT Marketplace',
    content: `**NFT Marketplace** is where you buy, sell, and trade book NFTs on Flow blockchain.

**Buying NFTs:**
- Browse available collections
- View NFT details and rarity
- Purchase with FLOW or DUC
- Instant delivery to your wallet
- View on FlowScan blockchain explorer

**Selling NFTs:**
- List any NFT you own
- Set your own price
- Receive payment in FLOW
- 5% creator royalty on resales
- Cancel listings anytime

**Collections Available:**
- Genesis Pass V2 (premium membership)
- BOAST6 Magazine (limited editions)
- Jeweled Hoard (classic ebooks)
- 49 Syllables on Life (poetry)
- Pride and Prejudice (audiobook NFT)
- Classic Literature series
- Religious texts collection

**Secondary Market:**
- Trade with other users
- Floor price tracking
- Sale history visible
- Rarity indicators
- Collection statistics

**Payment Options:**
- FLOW tokens (crypto native)
- DapperUtilityCoin (credit cards via Dapper)
- PAGE tokens (for some items)

**Fees:**
- 2.5% marketplace fee
- 5% creator royalty
- Gas fees (minimal on Flow)

**How to List:**
1. Go to Profile → My NFTs
2. Select NFT to list
3. Click "List for Sale"
4. Set price in FLOW
5. Confirm transaction`,
    relatedTopics: ['wallet', 'overview', 'profile']
  },

  'profile': {
    topic: 'User Profile Features',
    content: `**User Profile** is your personal space on Published NFT.

**Profile Components:**

**Avatar & Decorations:**
- Custom profile picture
- Avatar frames (NFT decorations)
- Bookmarks displayed (up to 3)
- Profile stamps and badges
- Rarity glow effects

**My Library:**
- All owned book NFTs
- Reading progress per book
- Sort by recent, title, author
- Filter by format (ebook, audiobook)
- Quick access to reader

**My Bookmarks:**
- Reading position bookmarks
- Notes on each bookmark
- Jump to saved positions
- Delete old bookmarks
- Sync across devices

**My NFTs:**
- All owned NFTs
- Decorations and collectibles
- List for sale options
- Transfer to other wallets
- View on FlowScan

**Decorations Tab:**
- Equip avatar frames
- Stake bookmarks
- Toggle stamps
- Preview combinations
- Shop for new items

**Statistics:**
- Books read count
- Reading time tracked
- Collection value
- Community rank
- Achievements earned

**Settings:**
- Connected wallet
- Email notifications
- Reading preferences
- Theme selection
- Privacy controls`,
    relatedTopics: ['wallet', 'community', 'overview']
  },

  'wallet': {
    topic: 'Wallet Integration',
    content: `**Wallet Integration** connects you to the Flow blockchain for NFT ownership.

**Supported Wallets:**

**Dapper Wallet (Recommended)**
- Credit card support
- Email-based login
- Custodial (managed keys)
- Best for beginners
- Used by NBA Top Shot

**Flow Wallet**
- Official Flow wallet
- Self-custody
- Browser extension
- Mobile app available
- Full control of keys

**Lilico Wallet**
- Flow-native wallet
- Self-custody
- Browser extension
- Cross-device sync
- NFT gallery built-in

**Connecting Wallet:**
1. Click "Connect Wallet" button
2. Choose your wallet provider
3. Approve connection request
4. Your address appears in header
5. Ready to buy/sell NFTs

**Wallet Features:**
- View FLOW balance
- View PAGE token balance
- See owned NFTs
- Transaction history
- One-click disconnect

**Security Tips:**
- Never share seed phrase
- Verify transaction details
- Use hardware wallet for large holdings
- Enable 2FA where available
- Keep wallet software updated

**Buying Crypto:**
- Dapper: Credit card in-app
- Flow Wallet: Various exchanges
- Coinbase → Flow address
- Kraken → Flow address`,
    relatedTopics: ['marketplace', 'profile', 'overview']
  },

  'community': {
    topic: 'Community Features',
    content: `**Community Features** connect you with other readers and collectors.

**Leaderboards:**
- Top collectors by NFT count
- Most active readers
- Highest value collections
- Recent activity feed
- Weekly/monthly rankings

**Achievements:**
- Early Adopter badge
- Bookworm (read X books)
- Collector (own X NFTs)
- Community Star
- Genesis Pass holder badge

**Social Features:**
- Public profiles
- Follow other users (coming soon)
- Share collections
- Activity feeds
- Reading recommendations

**Clubs (Coming Soon):**
- Join reading clubs
- Discuss books together
- Club-exclusive content
- Group challenges
- Virtual book clubs

**Events:**
- Limited edition drops
- Author AMAs
- Community votes
- Seasonal collections
- Holiday specials

**Points System:**
- Earn points for activity
- Reading earns points
- Purchases earn points
- Referrals earn points
- Redeem for decorations

**How to Participate:**
- Complete your profile
- Join discussions
- Participate in events
- Collect achievements
- Climb leaderboards`,
    relatedTopics: ['profile', 'overview']
  },

  'creators': {
    topic: 'Creator Features',
    content: `**Creator Features** help authors and publishers sell their work as NFTs.

**For Authors:**

**Publishing Options:**
- Mint ebooks as NFTs
- Create limited editions
- Set your own prices
- Earn royalties on resales
- Track sales analytics

**Content Types:**
- EPUB ebooks
- PDF documents
- Audiobooks
- Magazines
- Art books

**Royalties:**
- 5% on all secondary sales
- Automatic blockchain payments
- Transparent tracking
- No middlemen
- Instant settlement

**Tools Available:**
- AI cover generator
- EPUB upload and validation
- Metadata editor
- Collection management
- Sales dashboard

**Getting Started:**
1. Connect wallet
2. Go to Creator Dashboard
3. Upload your content
4. Set price and supply
5. Mint your NFT collection

**Best Practices:**
- High-quality cover images
- Complete metadata
- Reasonable pricing
- Engage with community
- Regular new releases

**Revenue Streams:**
- Primary sales
- Secondary royalties
- Limited editions
- Bundle packages
- Exclusive content

**Support:**
- Creator documentation
- Discord community
- Email support
- Tutorial videos`,
    relatedTopics: ['ai-tools', 'marketplace', 'overview']
  }
};

/**
 * Get app features info tool implementation
 */
export async function handleGetAppFeaturesInfo(params: GetAppFeaturesInfoParams) {
  const topic = params.topic || 'overview';

  const info = APP_FEATURES_INFO[topic];

  if (!info) {
    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          error: 'Topic not found',
          availableTopics: Object.keys(APP_FEATURES_INFO)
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
