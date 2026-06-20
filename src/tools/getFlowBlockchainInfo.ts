/**
 * Get Flow Blockchain Info Tool
 * Returns information about Flow blockchain concepts and Cadence
 */

import { z } from 'zod';

export const getFlowBlockchainInfoSchema = z.object({
  topic: z.enum([
    'basics',
    'cadence',
    'fcl',
    'wallets',
    'testnet',
    'mainnet',
    'transactions',
    'smart-contracts',
    'nft-standards'
  ]).describe('Flow blockchain topic to get information about')
});

export type GetFlowBlockchainInfoParams = z.infer<typeof getFlowBlockchainInfoSchema>;

const FLOW_INFO: Record<string, { title: string; content: string; resources: string[] }> = {
  'basics': {
    title: 'Flow Blockchain Basics',
    content: `Flow is a next-generation blockchain designed for mainstream applications, games, and digital assets. Built by Dapper Labs (creators of CryptoKitties and NBA Top Shot), Flow uses a unique multi-role architecture for scalability.

Key Features:
- Resource-oriented programming with Cadence
- Multi-role node architecture (no sharding)
- Developer-friendly with upgradeable smart contracts
- Fast and low-cost transactions
- Native support for NFTs and fungible tokens

Published NFT runs on Flow Testnet with plans for Mainnet deployment.`,
    resources: [
      'https://developers.flow.com/blockchain-development-tutorials',
      'https://flow.com/primer'
    ]
  },
  'cadence': {
    title: 'Cadence Smart Contract Language',
    content: `Cadence is Flow's resource-oriented programming language for smart contracts. It provides safety and security through its type system.

Key Concepts:
- Resources (@): Digital assets with ownership guarantees
- Capabilities: Secure access control
- Pre/post conditions: Built-in contract verification
- Upgradeable contracts: Update contracts without losing state
- MetadataViews: Standard for NFT metadata

Published NFT contracts use Cadence for NFT minting, marketplace listings, and DUC payments.`,
    resources: [
      'https://cadence-lang.org/docs',
      'https://github.com/flow-data-sources/flow-docs'
    ]
  },
  'fcl': {
    title: 'Flow Client Library (FCL)',
    content: `FCL is the standard library for interacting with Flow blockchain from web and mobile applications.

Features:
- Wallet authentication and authorization
- Transaction execution
- Script queries (read blockchain state)
- Multi-wallet support (Dapper, Lilico)
- React hooks for easy integration

Published NFT uses FCL for wallet connections and NFT purchases.`,
    resources: [
      'https://developers.flow.com/build/tools/clients/fcl-js',
      'https://github.com/onflow/fcl-js'
    ]
  },
  'wallets': {
    title: 'Flow Wallets',
    content: `Flow supports multiple wallet options:

1. **Dapper Wallet** (Recommended for Published NFT):
   - Credit card support via DapperUtilityCoin (DUC)
   - Email-based account creation
   - No seed phrases required
   - Ideal for non-crypto users

2. **Lilico Wallet**:
   - Flow-native wallet
   - Browser extension + mobile
   - Full self-custody

Published NFT supports Dapper and Lilico wallets.`,
    resources: [
      'https://docs.wallet.flow.com/',
      'https://accounts.meetdapper.com/'
    ]
  },
  'testnet': {
    title: 'Flow Testnet',
    content: `Flow Testnet is the testing network for Flow applications before mainnet deployment.

Current Published NFT Status:
- Network: Flow Testnet
- Account: 0x4c55dc21a9da7476
- Faucet: Get free test FLOW tokens at testnet-faucet.onflow.org
- Explorer: flowscan.io (switch to testnet)

Testnet vs Mainnet:
- Testnet: Free testing, no real value, can be reset
- Mainnet: Production, real transactions, permanent

Published NFT will migrate to Mainnet after thorough testing.`,
    resources: [
      'https://testnet-faucet.onflow.org',
      'https://flowscan.io/'
    ]
  },
  'mainnet': {
    title: 'Flow Mainnet',
    content: `Flow Mainnet is the production network for real-world applications and valuable NFTs.

Mainnet Features:
- Permanent blockchain state
- Real economic value
- Battle-tested infrastructure
- Integration with major marketplaces

Published NFT Mainnet Plans:
- Deploy after testnet validation
- Migrate existing NFT collections
- Enable real purchases with FLOW/DUC
- List on Flow marketplaces (FlowVerse, FlowtyMarket)

Timeline: TBD based on testing completion`,
    resources: [
      'https://flowscan.io/',
      'https://status.flow.com/'
    ]
  },
  'transactions': {
    title: 'Flow Transactions',
    content: `Flow transactions execute state changes on the blockchain.

Transaction Structure:
1. **Prepare**: Access account storage, authorize actions
2. **Pre**: Validation before execution
3. **Execute**: Main transaction logic
4. **Post**: Verification after execution

Published NFT Transactions:
- Mint NFT: Create new book/magazine NFT
- Purchase: Buy NFT with FLOW or DUC
- List for Sale: Create marketplace listing
- Transfer: Send NFT to another account

All transactions require wallet authorization and gas fees (paid by user or subsidized).`,
    resources: [
      'https://developers.flow.com/blockchain-development-tutorials/cadence/transactions',
      'https://flow.com/primer#primer-transactions'
    ]
  },
  'smart-contracts': {
    title: 'Flow Smart Contracts',
    content: `Flow smart contracts are written in Cadence and deployed to the blockchain.

Published NFT Contracts:
- **GenesisPassV2.cdc**: Genesis Pass NFT collection
- **BOAST6.cdc**: Magazine NFT contract
- **JeweledHoard.cdc**: eBook NFT contract
- **NFTStorefrontV2**: Marketplace for listings and purchases

Contract Features:
- Upgradeable (add features without redeployment)
- Resource-oriented (NFTs are secure resources)
- MetadataViews (standard NFT metadata)
- Composable (contracts can interact)

All contracts on testnet account: 0x4c55dc21a9da7476`,
    resources: [
      'https://developers.flow.com/blockchain-development-tutorials/cadence/smart-contracts',
      'https://flowscan.io/account/0x4c55dc21a9da7476'
    ]
  },
  'nft-standards': {
    title: 'Flow NFT Standards',
    content: `Flow has official NFT standards for interoperability:

1. **NonFungibleToken Interface**:
   - Standard for all NFT collections
   - Ensures marketplace compatibility
   - Defines Collection and NFT resources

2. **MetadataViews**:
   - Standard NFT metadata format
   - Provides display info, royalties, editions
   - Used by marketplaces and explorers

3. **NFTStorefrontV2**:
   - Standard marketplace contract
   - Listing and purchasing logic
   - Commission and royalty support

Published NFT implements all standards for full ecosystem compatibility.`,
    resources: [
      'https://github.com/onflow/flow-nft',
      'https://github.com/onflow/nft-storefront'
    ]
  }
};

/**
 * Get Flow blockchain info tool implementation
 */
export async function handleGetFlowBlockchainInfo(params: GetFlowBlockchainInfoParams) {
  const { topic } = params;

  const info = FLOW_INFO[topic];

  if (!info) {
    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          error: 'Topic not found',
          topic,
          availableTopics: Object.keys(FLOW_INFO)
        }, null, 2)
      }]
    };
  }

  return {
    content: [{
      type: 'text' as const,
      text: JSON.stringify({
        topic,
        title: info.title,
        content: info.content,
        resources: info.resources
      }, null, 2)
    }]
  };
}
