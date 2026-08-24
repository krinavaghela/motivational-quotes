import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ Bolt: Cache static JSON data fetch
// Prevents redundant network requests and concurrent fetching issues (thundering herd problem).
// Reduces network overhead by keeping static data in an in-memory singleton cache.
let quotesCache: Record<string, CategoryQuote[]> | null = null;
let fetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!quotesCache) {
      if (!fetchPromise) {
        fetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then((res) => res.json())
          .then((data) => {
            quotesCache = data;
            fetchPromise = null;
            return data;
          })
          .catch((error) => {
            fetchPromise = null;
            throw error;
          });
      }
      await fetchPromise;
    }
    
    const categoryQuotes = quotesCache?.[category] || [];
    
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


