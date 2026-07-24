import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ Bolt: Cache and promise tracker for static JSON requests to prevent redundant fetches
let quotesCache: Record<string, any> | null = null;
let fetchPromise: Promise<Record<string, any>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    let data;
    if (quotesCache) {
      data = quotesCache; // ⚡ Bolt: Return from cache if available
    } else {
      if (!fetchPromise) {
        // ⚡ Bolt: Track the fetch promise to coalesce concurrent requests
        fetchPromise = fetch(`${basePath}/data/quotesByCategory.json`).then(res => res.json());
      }
      data = await fetchPromise;
      quotesCache = data; // ⚡ Bolt: Store in cache for future requests
      fetchPromise = null; // Clean up tracking promise
    }
    
    const categoryQuotes = data[category] || [];
    
    return categoryQuotes.map((q: CategoryQuote) => ({
      _id: q.id,
      content: q.quote,
      author: q.author,
      tags: [category],
    }));
  } catch (error) {
    console.error('Error fetching category quotes:', error);
    fetchPromise = null; // ⚡ Bolt: Reset promise on error so we can retry
    return [];
  }
};

export const getRandomQuote = (quotes: Quote[]): Quote | null => {
  if (quotes.length === 0) return null;
  return quotes[Math.floor(Math.random() * quotes.length)];
};
