/**
 * Get Collection Info Tool
 * Returns details about Published NFT collections
 */

import { z } from 'zod';

export const getCollectionInfoSchema = z.object({
  collectionName: z.enum([
    'genesis-pass',
    'genesis-pass-v2',
    'boast6',
    'jeweled-hoard',
    '49-syllables',
    'pride-prejudice',
    'the-great-gatsby',
    'pride-and-prejudice',
    'groundwork-29',
    'boast-magazine-issue-6',
    'element',
    'the-jeweled-hoard',
    'delightful-novella-volume-1',
    'nightvision-wordler-extended-universe',
    'decoding-indian-economy',
    'may-nothingness-spare-us',
    'dansuki-village-volume-1',
    'notes-from-nowhere',
    'mancave-playbabes-2022',
    'mancave-elite-spring-2022',
    'boast-magazine-issue-5',
    'the-great-gatsby-audiobook',
    // Religious Texts - Free public minting
    'holy-bible',
    'quran',
    'torah',
    'bhagavad-gita',
    'dhammapada',
    'guru-granth-sahib',
    'mancave-playbabes-march-april-2022',
    'mancave-elite-march-april-2022',
    'playbabes-spring-special-edition-2022',
    'moby-dick-audiobook',
    'frankenstein-audiobook',
    'dracula-audiobook',
    'a-tale-of-two-cities-audiobook',
    'the-odyssey-audiobook',
    'war-and-peace-audiobook',
    'the-picture-of-dorian-gray-audiobook',
    'alice-s-adventures-in-wonderland-audiobook',
    'treasure-island-audiobook',
    'wuthering-heights-audiobook',
    'jane-eyre-audiobook',
    'the-count-of-monte-cristo-audiobook',
    'great-expectations-audiobook',
    'crime-and-punishment-audiobook',
    'pride-and-prejudice-audiobook',
    'don-quixote-audiobook',
    'the-scarlet-letter-audiobook',
    'the-call-of-the-wild-audiobook',
    'the-time-machine-audiobook',
    'little-women-audiobook',
    'the-secret-garden-audiobook',
    'adventures-of-huckleberry-finn-audiobook',
    'a-christmas-carol-audiobook',
    'the-invisible-man-audiobook',
    'the-adventures-of-sherlock-holmes-audiobook',
    'oliver-twist-audiobook'
  ]).describe('Name of the NFT collection to get information about')
});

export type GetCollectionInfoParams = z.infer<typeof getCollectionInfoSchema>;

interface CollectionInfo {
  name: string;
  displayName: string;
  description: string;
  price: {
    duc: string;
    flow?: string;
    usd?: string;
  };
  features: string[];
  network: string;
  contractAddress: string;
  availability: string;
  paymentMethods: string[];
}

const COLLECTIONS: Record<string, CollectionInfo> = {
  'genesis-pass-v2': {
    name: 'genesis-pass-v2',
    displayName: 'Genesis Pass V2',
    description: 'Premium library pass NFT with VR/AR reading, exclusive book access, and lifetime updates',
    price: {
      duc: '25 DUC',
      usd: '$25 USD'
    },
    features: [
      'VR/AR immersive book reading',
      'Access to entire Published NFT library',
      'EPUB reader with AI reading assistant',
      'Exclusive Genesis Pass holder perks',
      'Lifetime updates and new features',
      'Gold rarity tier'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'Available for purchase',
    paymentMethods: ['Dapper Wallet (credit card via DUC)', 'Flow Wallet (FLOW tokens)', 'Crossmint (fiat)']
  },
  'genesis-pass': {
    name: 'genesis-pass',
    displayName: 'Genesis Pass (Legacy)',
    description: 'Original Genesis Pass - replaced by Genesis Pass V2',
    price: {
      duc: 'Discontinued',
    },
    features: ['Legacy pass - upgrade to V2 for new features'],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'Discontinued - upgrade to V2',
    paymentMethods: []
  },
  'boast6': {
    name: 'boast6',
    displayName: 'BOAST6 Magazine',
    description: 'Digital magazine NFT with interactive content and multimedia features',
    price: {
      duc: '7 DUC',
      flow: '5 FLOW',
      usd: '$7 USD'
    },
    features: [
      'Interactive digital magazine',
      'Multimedia content',
      'EPUB format with AI assistant',
      'Dual payment options (DUC or FLOW)',
      'Random serial number (1-25)'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'Available for purchase',
    paymentMethods: ['Dapper Wallet (7 DUC)', 'Flow Wallet (5 FLOW)']
  },
  'jeweled-hoard': {
    name: 'jeweled-hoard',
    displayName: 'Jeweled Hoard eBook',
    description: 'Literary eBook NFT with exclusive content',
    price: {
      duc: '7 DUC',
      usd: '$7 USD'
    },
    features: [
      'Complete eBook in EPUB format',
      'AI reading assistant',
      'Unique serial number (1-25)',
      'Permanent ownership on Flow blockchain'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'Available for purchase',
    paymentMethods: ['Dapper Wallet (credit card via DUC)']
  },
  '49-syllables': {
    name: '49-syllables',
    displayName: '49 Syllables on Life',
    description: 'Poetry collection NFT',
    price: {
      duc: 'TBD',
    },
    features: [
      'Poetry collection',
      'EPUB format',
      'AI reading features'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'Coming soon',
    paymentMethods: ['TBD']
  },
  'pride-prejudice': {
    name: 'pride-prejudice',
    displayName: 'Pride and Prejudice',
    description: 'Classic literature NFT by Jane Austen',
    price: {
      duc: 'TBD',
    },
    features: [
      'Classic literature',
      'EPUB format',
      'AI reading assistant',
      'Immersive reading features'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'In development',
    paymentMethods: ['TBD']
  },
  'the-great-gatsby': {
    name: 'the-great-gatsby',
    displayName: 'The Great Gatsby',
    description: 'A timeless masterpiece capturing the essence of the American Dream in the Roaring Twenties. Follow the mysterious millionaire Jay Gatsby and his obsession with the beautiful Daisy Buchanan.',
    price: {
      duc: '7 DUC',
      usd: '$7 USD'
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
  },
  'pride-and-prejudice': {
    name: 'pride-and-prejudice',
    displayName: 'Pride and Prejudice',
    description: 'A timeless masterpiece exploring themes of love, social class, and individual agency in Regency England.',
    price: {
      duc: '1 DUC',
      usd: '$1 USD'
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
  },
  'groundwork-29': {
    name: 'groundwork-29',
    displayName: 'Groundwork 29',
    description: 'A gripping tale of construction, ambition, and the secrets buried beneath the foundation.',
    price: {
      duc: '15.99 DUC',
      usd: '$15.99 USD'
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
  },
  'boast-magazine-issue-6': {
    name: 'boast-magazine-issue-6',
    displayName: 'BOAST Magazine Issue 6',
    description: 'The latest issue featuring cutting-edge design, culture, and digital art from emerging creators in the NFT space.',
    price: {
      duc: '12.99 DUC',
      usd: '$12.99 USD'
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
  },
  'element': {
    name: 'element',
    displayName: 'Element',
    description: 'A mind-bending science fiction novel that explores the fundamental building blocks of reality itself.',
    price: {
      duc: '13.99 DUC',
      usd: '$13.99 USD'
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
  },
  'the-jeweled-hoard': {
    name: 'the-jeweled-hoard',
    displayName: 'The Jeweled Hoard',
    description: 'Hidden deep within the mountains of Eldrath lies The Jeweled Hoard—a treasure so magnificent it shimmers with ancient power.',
    price: {
      duc: '7 DUC',
      usd: '$7 USD'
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
  },
  'delightful-novella-volume-1': {
    name: 'delightful-novella-volume-1',
    displayName: 'Delightful Novella (Volume 1)',
    description: 'A captivating first volume that explores the darker side of modern storytelling with unexpected twists.',
    price: {
      duc: '11.99 DUC',
      usd: '$11.99 USD'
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
  },
  'nightvision-wordler-extended-universe': {
    name: 'nightvision-wordler-extended-universe',
    displayName: 'NIGHTvision: Wordler Extended Universe',
    description: 'An innovative graphic novel that blends digital art with immersive storytelling in the Wordler universe.',
    price: {
      duc: '14.99 DUC',
      usd: '$14.99 USD'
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
  },
  'decoding-indian-economy': {
    name: 'decoding-indian-economy',
    displayName: 'Decoding Indian Economy',
    description: 'A comprehensive guide to understanding the complexities of India\'s economic landscape with engaging illustrations.',
    price: {
      duc: '16.99 DUC',
      usd: '$16.99 USD'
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
  },
  'may-nothingness-spare-us': {
    name: 'may-nothingness-spare-us',
    displayName: 'May Nothingness Spare Us',
    description: 'A profound philosophical exploration of existence, identity, and the search for meaning in an uncertain world.',
    price: {
      duc: '13.49 DUC',
      usd: '$13.49 USD'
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
  },
  'dansuki-village-volume-1': {
    name: 'dansuki-village-volume-1',
    displayName: 'Dansuki Village (Volume 1)',
    description: 'A mystical tale set in a peaceful village that holds ancient secrets and supernatural mysteries.',
    price: {
      duc: '12.49 DUC',
      usd: '$12.49 USD'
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
  },
  'notes-from-nowhere': {
    name: 'notes-from-nowhere',
    displayName: 'Notes From Nowhere',
    description: 'A tropical adventure story that follows a mysterious journey through uncharted territories and hidden truths.',
    price: {
      duc: '10.99 DUC',
      usd: '$10.99 USD'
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
  },
  'mancave-playbabes-2022': {
    name: 'mancave-playbabes-2022',
    displayName: 'MANCAVE Playbabes 2022',
    description: 'The March/April 2022 edition featuring Ashe Parker, Vena Sky, and other featured models. A lifestyle magazine celebrating fashion, sports, and entertainment. Subscribe for bimonthly airdrops!',
    price: {
      duc: '14.99 DUC',
      usd: '$14.99 USD'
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
  },
  'mancave-elite-spring-2022': {
    name: 'mancave-elite-spring-2022',
    displayName: 'MANCAVE Elite Spring 2022',
    description: 'The spring issue featuring Haylee JOI, Lisa DAWN, Beniada JAKIC and other models. Focuses on mental health awareness and fashion.',
    price: {
      duc: '14.99 DUC',
      usd: '$14.99 USD'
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
  },
  'boast-magazine-issue-5': {
    name: 'boast-magazine-issue-5',
    displayName: 'BOAST Magazine Issue 5',
    description: 'Featuring Nicole Gatrell, Ashley Reidy, Missy Motts, and Kinzie Hicks. A digital art and culture magazine showcasing emerging creators.',
    price: {
      duc: '12.99 DUC',
      usd: '$12.99 USD'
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
  },
  'the-great-gatsby-audiobook': {
    name: 'the-great-gatsby-audiobook',
    displayName: 'The Great Gatsby (Audiobook)',
    description: 'F. Scott Fitzgerald\'s masterpiece about the American Dream. Experience this timeless classic narrated by LibriVox volunteers. Completely FREE public domain audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },

  // ==========================================
  // RELIGIOUS TEXTS - Free Public Minting
  // ==========================================

  'holy-bible': {
    name: 'holy-bible',
    displayName: 'The Holy Bible',
    description: 'The sacred text of Christianity containing the Old and New Testaments. Experience the Word of God in digital NFT format with immersive reading features. FREE to mint - spreading faith through blockchain technology.',
    price: {
      duc: '0 DUC',
      usd: 'FREE'
    },
    features: [
      'Complete Old and New Testaments',
      'EPUB format with AI reading assistant',
      'VR/AR immersive reading experience',
      'Text-to-speech narration',
      'Cross-references and study tools',
      'FREE public minting',
      'Permanent NFT ownership on Flow blockchain'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'FREE - Available for public minting',
    paymentMethods: ['FREE - No payment required (gas fees covered)']
  },
  'quran': {
    name: 'quran',
    displayName: 'The Holy Quran',
    description: 'The central religious text of Islam, believed to be a revelation from Allah. Experience the sacred words of the Quran in digital NFT format with Arabic text and translations. FREE to mint.',
    price: {
      duc: '0 DUC',
      usd: 'FREE'
    },
    features: [
      'Complete Quran with Arabic text',
      'Multiple language translations',
      'EPUB format with AI reading assistant',
      'VR/AR immersive reading experience',
      'Audio recitation support',
      'FREE public minting',
      'Permanent NFT ownership on Flow blockchain'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'FREE - Available for public minting',
    paymentMethods: ['FREE - No payment required (gas fees covered)']
  },
  'torah': {
    name: 'torah',
    displayName: 'The Torah',
    description: 'The foundational text of Judaism containing the Five Books of Moses (Pentateuch). Experience the sacred Jewish scriptures in digital NFT format. FREE to mint.',
    price: {
      duc: '0 DUC',
      usd: 'FREE'
    },
    features: [
      'Complete Five Books of Moses',
      'Hebrew text with translations',
      'EPUB format with AI reading assistant',
      'VR/AR immersive reading experience',
      'Commentary and study notes',
      'FREE public minting',
      'Permanent NFT ownership on Flow blockchain'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'FREE - Available for public minting',
    paymentMethods: ['FREE - No payment required (gas fees covered)']
  },
  'bhagavad-gita': {
    name: 'bhagavad-gita',
    displayName: 'Bhagavad Gita',
    description: 'The 700-verse Hindu scripture that is part of the epic Mahabharata. Contains the conversation between Prince Arjuna and Lord Krishna. Experience ancient Hindu wisdom in digital NFT format. FREE to mint.',
    price: {
      duc: '0 DUC',
      usd: 'FREE'
    },
    features: [
      'Complete 18 chapters',
      'Sanskrit text with translations',
      'EPUB format with AI reading assistant',
      'VR/AR immersive reading experience',
      'Commentary and philosophical insights',
      'FREE public minting',
      'Permanent NFT ownership on Flow blockchain'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'FREE - Available for public minting',
    paymentMethods: ['FREE - No payment required (gas fees covered)']
  },
  'dhammapada': {
    name: 'dhammapada',
    displayName: 'The Dhammapada',
    description: 'A collection of sayings of the Buddha in verse form, one of the most widely read Buddhist scriptures. Contains 423 verses organized in 26 chapters. Experience Buddhist wisdom in digital NFT format. FREE to mint.',
    price: {
      duc: '0 DUC',
      usd: 'FREE'
    },
    features: [
      'Complete 423 verses in 26 chapters',
      'Pali text with translations',
      'EPUB format with AI reading assistant',
      'VR/AR immersive reading experience',
      'Commentary and meditation guides',
      'FREE public minting',
      'Permanent NFT ownership on Flow blockchain'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'FREE - Available for public minting',
    paymentMethods: ['FREE - No payment required (gas fees covered)']
  },
  'guru-granth-sahib': {
    name: 'guru-granth-sahib',
    displayName: 'Guru Granth Sahib',
    description: 'The central religious scripture of Sikhism, regarded as the eternal living Guru. Contains hymns and writings of Sikh Gurus and saints. Experience Sikh wisdom in digital NFT format. FREE to mint.',
    price: {
      duc: '0 DUC',
      usd: 'FREE'
    },
    features: [
      'Complete sacred text',
      'Gurmukhi script with translations',
      'EPUB format with AI reading assistant',
      'VR/AR immersive reading experience',
      'Hymns with musical notations (ragas)',
      'FREE public minting',
      'Permanent NFT ownership on Flow blockchain'
    ],
    network: 'Flow Testnet',
    contractAddress: '0x4c55dc21a9da7476',
    availability: 'FREE - Available for public minting',
    paymentMethods: ['FREE - No payment required (gas fees covered)']
  },
  'mancave-playbabes-march-april-2022': {
    name: 'mancave-playbabes-march-april-2022',
    displayName: 'MANCAVE Playbabes March/April 2022',
    description: 'The March/April 2022 edition featuring Ashe Parker, Vena Sky, and other featured models. A lifestyle magazine celebrating fashion, sports, and entertainment. Subscribe for bimonthly airdrops!',
    price: {
      duc: '5 DUC',
      usd: '$5 USD'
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
  },
  'mancave-elite-march-april-2022': {
    name: 'mancave-elite-march-april-2022',
    displayName: 'MANCAVE Elite March/April 2022',
    description: 'The Elite edition represents the pinnacle of Mancave Magazine. Premium exclusive content, stunning high-resolution photography, and collector-grade quality throughout.',
    price: {
      duc: '5 DUC',
      usd: '$5 USD'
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
  },
  'playbabes-spring-special-edition-2022': {
    name: 'playbabes-spring-special-edition-2022',
    displayName: 'Playbabes Spring Special Edition 2022',
    description: 'Playbabes Spring Special Edition 2022 - a premium lifestyle magazine featuring exclusive photography and content from Mancave Magazine\'s special editions collection.',
    price: {
      duc: '5 DUC',
      usd: '$5 USD'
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
  },
  'moby-dick-audiobook': {
    name: 'moby-dick-audiobook',
    displayName: 'Moby Dick (Audiobook)',
    description: 'The epic tale of Captain Ahab\'s obsessive quest for revenge against Moby Dick, the great white whale. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'frankenstein-audiobook': {
    name: 'frankenstein-audiobook',
    displayName: 'Frankenstein (Audiobook)',
    description: 'Mary Shelley\'s groundbreaking tale of Victor Frankenstein and his monstrous creation. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'dracula-audiobook': {
    name: 'dracula-audiobook',
    displayName: 'Dracula (Audiobook)',
    description: 'The classic vampire tale that defined the genre. Follow Jonathan Harker\'s terrifying encounter with Count Dracula. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'a-tale-of-two-cities-audiobook': {
    name: 'a-tale-of-two-cities-audiobook',
    displayName: 'A Tale of Two Cities (Audiobook)',
    description: 'Set against the turbulent backdrop of the French Revolution, Dickens weaves a tale of love, sacrifice, and redemption. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'the-odyssey-audiobook': {
    name: 'the-odyssey-audiobook',
    displayName: 'The Odyssey (Audiobook)',
    description: 'The epic journey of Odysseus as he struggles to return home after the Trojan War. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'war-and-peace-audiobook': {
    name: 'war-and-peace-audiobook',
    displayName: 'War and Peace (Audiobook)',
    description: 'Tolstoy\'s magnum opus follows Russian aristocratic families through the Napoleonic Wars. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'the-picture-of-dorian-gray-audiobook': {
    name: 'the-picture-of-dorian-gray-audiobook',
    displayName: 'The Picture of Dorian Gray (Audiobook)',
    description: 'Oscar Wilde\'s only novel about a young man whose portrait ages while he remains forever young. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'alice-s-adventures-in-wonderland-audiobook': {
    name: 'alice-s-adventures-in-wonderland-audiobook',
    displayName: "Alice's Adventures in Wonderland (Audiobook)",
    description: 'Follow Alice down the rabbit hole into a world of wonder and nonsense. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'treasure-island-audiobook': {
    name: 'treasure-island-audiobook',
    displayName: 'Treasure Island (Audiobook)',
    description: 'The quintessential pirate adventure! Young Jim Hawkins finds a treasure map and embarks on a perilous voyage. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'wuthering-heights-audiobook': {
    name: 'wuthering-heights-audiobook',
    displayName: 'Wuthering Heights (Audiobook)',
    description: 'Emily Brontë\'s passionate tale of the doomed love between Heathcliff and Catherine on the wild Yorkshire moors. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'jane-eyre-audiobook': {
    name: 'jane-eyre-audiobook',
    displayName: 'Jane Eyre (Audiobook)',
    description: 'The story of a passionate, independent woman who falls in love with her mysterious employer. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'the-count-of-monte-cristo-audiobook': {
    name: 'the-count-of-monte-cristo-audiobook',
    displayName: 'The Count of Monte Cristo (Audiobook)',
    description: 'An epic tale of betrayal, imprisonment, and elaborate revenge. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'great-expectations-audiobook': {
    name: 'great-expectations-audiobook',
    displayName: 'Great Expectations (Audiobook)',
    description: 'Pip\'s journey from humble origins to gentleman status is one of Dickens\' most beloved tales. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'crime-and-punishment-audiobook': {
    name: 'crime-and-punishment-audiobook',
    displayName: 'Crime and Punishment (Audiobook)',
    description: 'Dostoevsky\'s masterpiece follows Raskolnikov, who commits a terrible crime and struggles with guilt. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'pride-and-prejudice-audiobook': {
    name: 'pride-and-prejudice-audiobook',
    displayName: 'Pride and Prejudice (Audiobook)',
    description: 'Jane Austen\'s beloved masterpiece about the witty Elizabeth Bennet and the proud Mr. Darcy. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'don-quixote-audiobook': {
    name: 'don-quixote-audiobook',
    displayName: 'Don Quixote (Audiobook)',
    description: 'The adventures of a nobleman who loses his sanity and decides to become a knight-errant. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'the-scarlet-letter-audiobook': {
    name: 'the-scarlet-letter-audiobook',
    displayName: 'The Scarlet Letter (Audiobook)',
    description: 'A woman in Puritan Massachusetts is punished for adultery and struggles to create a new life. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'the-call-of-the-wild-audiobook': {
    name: 'the-call-of-the-wild-audiobook',
    displayName: 'The Call of the Wild (Audiobook)',
    description: 'A domesticated dog becomes feral in the Yukon during the Klondike Gold Rush. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'the-time-machine-audiobook': {
    name: 'the-time-machine-audiobook',
    displayName: 'The Time Machine (Audiobook)',
    description: 'A scientist travels to the far future and discovers a disturbing fate for humanity. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'little-women-audiobook': {
    name: 'little-women-audiobook',
    displayName: 'Little Women (Audiobook)',
    description: 'The beloved story of the March sisters growing up during the Civil War era. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'the-secret-garden-audiobook': {
    name: 'the-secret-garden-audiobook',
    displayName: 'The Secret Garden (Audiobook)',
    description: 'A spoiled orphan discovers a hidden garden and finds healing and friendship. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'adventures-of-huckleberry-finn-audiobook': {
    name: 'adventures-of-huckleberry-finn-audiobook',
    displayName: 'Adventures of Huckleberry Finn (Audiobook)',
    description: 'Huck Finn\'s journey down the Mississippi River with the escaped slave Jim. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'a-christmas-carol-audiobook': {
    name: 'a-christmas-carol-audiobook',
    displayName: 'A Christmas Carol (Audiobook)',
    description: 'The classic tale of Ebenezer Scrooge and his transformation on Christmas Eve. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'the-invisible-man-audiobook': {
    name: 'the-invisible-man-audiobook',
    displayName: 'The Invisible Man (Audiobook)',
    description: 'A scientist discovers how to make himself invisible but slowly descends into madness. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'the-adventures-of-sherlock-holmes-audiobook': {
    name: 'the-adventures-of-sherlock-holmes-audiobook',
    displayName: 'The Adventures of Sherlock Holmes (Audiobook)',
    description: 'A collection of twelve detective stories featuring the legendary Sherlock Holmes. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
  'oliver-twist-audiobook': {
    name: 'oliver-twist-audiobook',
    displayName: 'Oliver Twist (Audiobook)',
    description: 'A timeless tale of an orphan\'s struggle for survival and identity in Victorian England. FREE LibriVox audiobook.',
    price: {
      duc: '0 DUC',
      usd: '$0 USD'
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
  },
};

/**
 * Get collection info tool implementation
 */
export async function handleGetCollectionInfo(params: GetCollectionInfoParams) {
  const { collectionName } = params;

  const collection = COLLECTIONS[collectionName];

  if (!collection) {
    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          error: 'Collection not found',
          collectionName,
          availableCollections: Object.keys(COLLECTIONS)
        }, null, 2)
      }]
    };
  }

  return {
    content: [{
      type: 'text' as const,
      text: JSON.stringify({
        collection,
        purchaseUrl: `https://publishednft.io/description/${collectionName}`,
        marketplaceUrl: 'https://publishednft.io/marketplace'
      }, null, 2)
    }]
  };
}
