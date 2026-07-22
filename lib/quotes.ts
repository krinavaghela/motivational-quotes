import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// In-memory cache for static JSON and promise tracker for concurrent fetches
let quotesCache: Record<string, CategoryQuote[]> | null = null;
let fetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    let data;
    if (quotesCache) {
      // ⚡ Bolt: Use cached data to prevent redundant network requests
      data = quotesCache;
    } else {
      if (!fetchPromise) {
        // ⚡ Bolt: Track inflight promise to handle concurrent fetches without multiple requests
        fetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then(res => res.json())
          .then(parsed => {
            quotesCache = parsed;
            fetchPromise = null;
            return parsed;
          })
          .catch(err => {
            fetchPromise = null;
            throw err;
          });
      }
      data = await fetchPromise;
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
    return [];
  }
};

export const getRandomQuote = (quotes: Quote[]): Quote | null => {
  if (quotes.length === 0) return null;
  return quotes[Math.floor(Math.random() * quotes.length)];
};


