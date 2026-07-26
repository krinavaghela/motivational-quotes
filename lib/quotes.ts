import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ BOLT OPTIMIZATION: In-memory singleton cache & shared promise tracker for static JSON fetches.
// Why: Prevents redundant network requests and handles concurrent fetches when navigating categories.
let quotesCache: Record<string, CategoryQuote[]> | null = null;
let fetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!quotesCache) {
      // Shared promise tracker prevents multiple concurrent network requests
      if (!fetchPromise) {
        fetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then((res) => res.json())
          .then((data) => {
            quotesCache = data;
            return data;
          })
          .catch((error) => {
            fetchPromise = null;
            throw error;
          });
      }
      await fetchPromise;
    }
    
    const data = quotesCache || {};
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


