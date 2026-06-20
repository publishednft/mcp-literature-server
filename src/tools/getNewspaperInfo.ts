/**
 * Get Newspaper Info Tool
 * Returns information about the Public Domain Newspapers feature
 * Data from Library of Congress Chronicling America collection
 */

import { z } from 'zod';

export const getNewspaperInfoSchema = z.object({
  topic: z.enum([
    'overview',
    'how-to-browse',
    'search-tips',
    'by-state',
    'by-era',
    'popular-newspapers',
    'features',
    'public-domain'
  ]).optional().describe('The newspaper topic to explain')
});

export type GetNewspaperInfoParams = z.infer<typeof getNewspaperInfoSchema>;

// Sample of popular newspapers from the archive
const POPULAR_NEWSPAPERS = [
  {
    title: 'New-York Tribune',
    state: 'New York',
    city: 'New York',
    years: '1841-1922',
    issueCount: 25000,
    description: 'One of the most influential American newspapers of the 19th century, founded by Horace Greeley.'
  },
  {
    title: 'The San Francisco Call',
    state: 'California',
    city: 'San Francisco',
    years: '1895-1913',
    issueCount: 18500,
    description: 'Major California newspaper covering the Gold Rush era and San Francisco earthquake.'
  },
  {
    title: 'The Washington Post',
    state: 'District of Columbia',
    city: 'Washington',
    years: '1877-1922',
    issueCount: 16500,
    description: 'Historic issues of the nation\'s capital newspaper.'
  },
  {
    title: 'The Evening World',
    state: 'New York',
    city: 'New York',
    years: '1887-1931',
    issueCount: 13200,
    description: 'Joseph Pulitzer\'s popular evening newspaper.'
  },
  {
    title: 'Evening Star',
    state: 'District of Columbia',
    city: 'Washington',
    years: '1854-1972',
    issueCount: 12000,
    description: 'Washington DC\'s leading evening newspaper for over a century.'
  },
  {
    title: 'The Salt Lake Herald',
    state: 'Utah',
    city: 'Salt Lake City',
    years: '1870-1920',
    issueCount: 11000,
    description: 'Coverage of Utah\'s development and Mormon history.'
  }
];

// State coverage information
const STATE_COVERAGE = {
  topStates: [
    { state: 'New York', papers: 150, description: 'NYC papers, upstate journals, immigrant press' },
    { state: 'California', papers: 120, description: 'Gold Rush era, early Hollywood, agriculture' },
    { state: 'District of Columbia', papers: 45, description: 'Political coverage, national news' },
    { state: 'Pennsylvania', papers: 100, description: 'Philadelphia papers, coal region news' },
    { state: 'Texas', papers: 85, description: 'Frontier era, cattle drives, oil boom' },
    { state: 'Illinois', papers: 90, description: 'Chicago papers, prairie settlements' }
  ],
  totalStates: 54,
  note: 'All 50 states plus DC and territories are represented'
};

// Era breakdown
const ERA_COVERAGE = {
  eras: [
    {
      name: 'Pre-Civil War (1736-1860)',
      description: 'Colonial newspapers, Revolutionary War coverage, early Republic',
      highlights: ['Benjamin Franklin\'s Pennsylvania Gazette', 'Abolitionist newspapers', 'Westward expansion']
    },
    {
      name: 'Civil War Era (1861-1865)',
      description: 'War correspondence, Lincoln coverage, homefront news',
      highlights: ['Battle reports from both sides', 'Lincoln\'s speeches and assassination', 'Emancipation coverage']
    },
    {
      name: 'Reconstruction & Gilded Age (1866-1899)',
      description: 'Industrial growth, immigration waves, Western expansion',
      highlights: ['Transcontinental railroad completion', 'Labor movement', 'Spanish-American War']
    },
    {
      name: 'Progressive Era (1900-1920)',
      description: 'Reform movements, WWI, women\'s suffrage',
      highlights: ['Titanic sinking', 'World War I coverage', 'Prohibition debates']
    },
    {
      name: 'Roaring Twenties (1920-1929)',
      description: 'Jazz Age, Prohibition era, economic boom',
      highlights: ['Prohibition coverage', 'Sports heroes', '1929 stock market crash']
    },
    {
      name: 'Great Depression & WWII (1930-1945)',
      description: 'Economic crisis, New Deal, World War II',
      highlights: ['Dust Bowl coverage', 'Pearl Harbor', 'D-Day and V-E Day']
    }
  ],
  range: '1736-1963',
  note: 'All content is in the public domain (pre-1964 publication)'
};

const NEWSPAPER_INFO: Record<string, object> = {
  overview: {
    title: 'Public Domain Newspapers',
    description: 'Browse historical newspapers from the Library of Congress Chronicling America collection. Access digitized pages from thousands of American newspapers dating from 1736 to 1963 - all in the public domain.',
    source: 'Library of Congress - Chronicling America',
    sourceUrl: 'https://chroniclingamerica.loc.gov',
    stats: {
      totalNewspapers: '2,800+',
      totalPages: '19+ million',
      dateRange: '1736-1963',
      states: '54 (all 50 states + DC + territories)',
      languages: 'English, German, Spanish, French, Italian, and more'
    },
    features: [
      'Full-text OCR search across all pages',
      'High-resolution page images',
      'Browse by state, date, or newspaper title',
      'Download individual pages as PDF or images',
      'Completely free - all content is public domain'
    ],
    accessUrl: 'https://publishednft.io/newspapers'
  },

  'how-to-browse': {
    title: 'How to Browse Historical Newspapers',
    steps: [
      {
        step: 1,
        title: 'Go to the Newspapers Page',
        description: 'Navigate to publishednft.io/newspapers to access the newspaper browser'
      },
      {
        step: 2,
        title: 'Search or Filter',
        description: 'Use the search bar to find newspapers by name or city. Use filters to narrow by state or date range.'
      },
      {
        step: 3,
        title: 'Select a Newspaper',
        description: 'Click on a newspaper card to open the issue browser and see available dates.'
      },
      {
        step: 4,
        title: 'Browse Issues',
        description: 'Select a year and month to find specific issues. Click on an issue to view individual pages.'
      },
      {
        step: 5,
        title: 'View and Download',
        description: 'View high-resolution page images. Use zoom and pan controls. Download pages as images or PDF.'
      }
    ],
    tips: [
      'Use the state filter to find local historical papers',
      'Sort by "Most Issues" to find newspapers with the best coverage',
      'The year range filter helps find newspapers from specific eras',
      'All content is free to use - no restrictions on downloading or sharing'
    ]
  },

  'search-tips': {
    title: 'Newspaper Search Tips',
    searchMethods: [
      {
        method: 'By Newspaper Name',
        example: 'Search "Tribune" to find all Tribune newspapers',
        tip: 'Partial matches work - "Evening" finds all evening papers'
      },
      {
        method: 'By City',
        example: 'Search "San Francisco" to find SF newspapers',
        tip: 'Major cities have multiple newspapers to explore'
      },
      {
        method: 'By State',
        example: 'Use the state dropdown to filter by state',
        tip: 'Great for researching local history'
      },
      {
        method: 'By Date Range',
        example: 'Set year range 1860-1865 for Civil War era',
        tip: 'Helps find papers active during specific events'
      }
    ],
    researchTips: [
      'Cross-reference multiple newspapers for different perspectives',
      'Local papers often have details missing from national coverage',
      'Immigrant newspapers (German, Italian, etc.) offer unique perspectives',
      'Advertisements reveal fascinating details about daily life'
    ]
  },

  'by-state': {
    title: 'Newspapers by State',
    coverage: STATE_COVERAGE,
    howToFilter: 'Use the State dropdown on the newspapers page to filter by any US state or territory',
    researchValue: 'Local newspapers are invaluable for genealogy research, local history, and finding stories not covered by national papers'
  },

  'by-era': {
    title: 'Newspapers by Historical Era',
    ...ERA_COVERAGE,
    researchSuggestions: [
      'Search for specific dates of major events (battles, elections, disasters)',
      'Compare coverage of the same event across different papers',
      'Look at papers from both North and South during Civil War',
      'Track immigration patterns through ethnic press coverage'
    ]
  },

  'popular-newspapers': {
    title: 'Popular Historical Newspapers',
    description: 'Some of the most frequently accessed newspapers in our collection',
    newspapers: POPULAR_NEWSPAPERS,
    note: 'These represent just a fraction of the 2,800+ newspapers available',
    accessUrl: 'https://publishednft.io/newspapers'
  },

  features: {
    title: 'Newspaper Browser Features',
    viewingFeatures: [
      'High-resolution page viewing with zoom up to 5x',
      'Pan and scroll through large newspaper pages',
      'OCR text extraction for searchable content',
      'Page-by-page navigation within issues',
      'Jump to specific pages in multi-page issues'
    ],
    downloadOptions: [
      'Download individual pages as high-resolution images',
      'PDF download for printing and archiving',
      'No watermarks or restrictions - all public domain'
    ],
    browsingFeatures: [
      'Thumbnail previews of newspaper covers',
      'Issue calendar showing available dates',
      'Sort by title, state, year, or issue count',
      'Responsive design works on mobile and desktop'
    ],
    comingSoon: [
      'Full-text search across all OCR content',
      'Personal collections and bookmarks',
      'Share specific pages with direct links',
      'AI-powered article extraction'
    ]
  },

  'public-domain': {
    title: 'About Public Domain Content',
    whatItMeans: 'All newspapers in this collection were published before 1964 and are now in the public domain. This means:',
    rights: [
      'Free to view, download, and share',
      'Free to use for research, education, or any purpose',
      'No copyright restrictions or licensing fees',
      'Can be republished, quoted, or reproduced freely'
    ],
    source: {
      name: 'Library of Congress - Chronicling America',
      description: 'The National Digital Newspaper Program, a partnership between the Library of Congress and the National Endowment for the Humanities',
      mission: 'To develop an Internet-based, searchable database of U.S. newspapers with information about American newspapers and select digitized pages'
    },
    dateRange: {
      earliest: 1736,
      latest: 1963,
      note: 'Content published before 1928 is definitively public domain. Content from 1928-1963 may also be public domain depending on copyright registration and renewal status.'
    }
  }
};

/**
 * Get newspaper info tool implementation
 */
export async function handleGetNewspaperInfo(params: GetNewspaperInfoParams) {
  const topic = params.topic || 'overview';

  const info = NEWSPAPER_INFO[topic];

  if (!info) {
    return {
      content: [{
        type: 'text' as const,
        text: JSON.stringify({
          error: 'Topic not found',
          topic,
          availableTopics: Object.keys(NEWSPAPER_INFO)
        }, null, 2)
      }]
    };
  }

  return {
    content: [{
      type: 'text' as const,
      text: JSON.stringify({
        ...info,
        accessUrl: 'https://publishednft.io/newspapers',
        sourceUrl: 'https://chroniclingamerica.loc.gov'
      }, null, 2)
    }]
  };
}
