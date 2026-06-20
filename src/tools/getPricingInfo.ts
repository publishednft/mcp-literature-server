/**
 * Get Pricing Info Tool
 * Returns current pricing for all Published NFT collections
 */

import { z } from 'zod';

export const getPricingInfoSchema = z.object({});

export type GetPricingInfoParams = z.infer<typeof getPricingInfoSchema>;

interface PricingInfo {
  collection: string;
  displayName: string;
  prices: {
    duc?: string;
    flow?: string;
    usd?: string;
  };
  paymentMethods: string[];
  availability: string;
}

/**
 * Get pricing info tool implementation
 */
export async function handleGetPricingInfo(params: GetPricingInfoParams) {
  const pricing: PricingInfo[] = [
    {
      collection: 'genesis-pass-v2',
      displayName: 'Genesis Pass V2',
      prices: {
        duc: '25 DUC',
        usd: '$25 USD'
      },
      paymentMethods: [
        'Dapper Wallet (credit card → DUC)',
        'Crossmint (credit card, Apple Pay, Google Pay)'
      ],
      availability: 'Available now'
    },
    {
      collection: 'boast6',
      displayName: 'BOAST6 Magazine',
      prices: {
        duc: '7 DUC',
        flow: '5 FLOW',
        usd: '$7 USD'
      },
      paymentMethods: [
        'Dapper Wallet (7 DUC)',
        'Flow Wallet (5 FLOW)'
      ],
      availability: 'Available now'
    },
    {
      collection: 'jeweled-hoard',
      displayName: 'Jeweled Hoard eBook',
      prices: {
        duc: '7 DUC',
        usd: '$7 USD'
      },
      paymentMethods: [
        'Dapper Wallet (credit card → DUC)'
      ],
      availability: 'Available now'
    },
    {
      collection: '49-syllables',
      displayName: '49 Syllables on Life',
      prices: {
        usd: 'TBD'
      },
      paymentMethods: ['TBD'],
      availability: 'Coming soon'
    },
    {
      collection: 'pride-prejudice',
      displayName: 'Pride and Prejudice',
      prices: {
        usd: 'TBD'
      },
      paymentMethods: ['TBD'],
      availability: 'In development'
    },
    // Religious Texts - FREE to mint
    {
      collection: 'holy-bible',
      displayName: 'The Holy Bible',
      prices: {
        duc: '0 DUC',
        usd: 'FREE'
      },
      paymentMethods: ['FREE - No payment required (gas fees covered)'],
      availability: 'FREE - Available for public minting'
    },
    {
      collection: 'quran',
      displayName: 'The Holy Quran',
      prices: {
        duc: '0 DUC',
        usd: 'FREE'
      },
      paymentMethods: ['FREE - No payment required (gas fees covered)'],
      availability: 'FREE - Available for public minting'
    },
    {
      collection: 'torah',
      displayName: 'The Torah',
      prices: {
        duc: '0 DUC',
        usd: 'FREE'
      },
      paymentMethods: ['FREE - No payment required (gas fees covered)'],
      availability: 'FREE - Available for public minting'
    },
    {
      collection: 'bhagavad-gita',
      displayName: 'Bhagavad Gita',
      prices: {
        duc: '0 DUC',
        usd: 'FREE'
      },
      paymentMethods: ['FREE - No payment required (gas fees covered)'],
      availability: 'FREE - Available for public minting'
    },
    {
      collection: 'dhammapada',
      displayName: 'The Dhammapada',
      prices: {
        duc: '0 DUC',
        usd: 'FREE'
      },
      paymentMethods: ['FREE - No payment required (gas fees covered)'],
      availability: 'FREE - Available for public minting'
    },
    {
      collection: 'guru-granth-sahib',
      displayName: 'Guru Granth Sahib',
      prices: {
        duc: '0 DUC',
        usd: 'FREE'
      },
      paymentMethods: ['FREE - No payment required (gas fees covered)'],
      availability: 'FREE - Available for public minting'
    }
  ];

  const notes = [
    'All prices are for Flow Testnet (test purchases)',
    'Mainnet pricing will be announced before production launch',
    'DUC (DapperUtilityCoin) can be purchased with credit card in Dapper Wallet',
    'FLOW tokens can be purchased on exchanges or received from testnet faucet',
    'Crossmint enables fiat payments without crypto wallet',
    'Religious texts (Bible, Quran, Torah, Bhagavad Gita, Dhammapada, Guru Granth Sahib) are FREE to mint'
  ];

  return {
    content: [{
      type: 'text' as const,
      text: JSON.stringify({
        pricing,
        notes,
        paymentGuide: {
          dapperWallet: 'Connect Dapper Wallet → Buy DUC with credit card → Purchase NFT',
          flowWallet: 'Connect Flow Wallet → Ensure FLOW balance → Purchase NFT',
          crossmint: 'Pay with credit card, Apple Pay, or Google Pay → Receive NFT via email'
        },
        supportedWallets: ['Dapper Wallet', 'Lilico Wallet'],
        network: 'Flow Testnet (0x4c55dc21a9da7476)'
      }, null, 2)
    }]
  };
}
