import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// In-memory cache for static quotes data to prevent redundant network requests
let cachedQuotesData: Record<string, CategoryQuote[]> | null = null;
// Shared promise tracker to handle concurrent fetch requests
let fetchQuotesPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!cachedQuotesData) {
      if (!fetchQuotesPromise) {
        fetchQuotesPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then((res) => res.json())
          .catch((err) => {
            // Clear the rejected promise so subsequent calls can retry instead of permanently caching the failure
            fetchQuotesPromise = null;
            throw err;
          });
      }
      cachedQuotesData = await fetchQuotesPromise;
    }
    
    // Use non-null assertion since it's populated across the async boundary
    const data = cachedQuotesData!;
    const categoryQuotes = data[category] || [];
    
    return categoryQuotes.map((q: CategoryQuote) => ({
      _id: q.id,
      content: q.quote,
      author: q.author,
      tags: [category],
    }));
  } catch (error) {
    console.error('Error fetching category quotes:', error);
    return [];
  }
};

export const getRandomQuote = (quotes: Quote[]): Quote | null => {
  if (quotes.length === 0) return null;
  return quotes[Math.floor(Math.random() * quotes.length)];
};


