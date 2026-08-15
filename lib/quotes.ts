import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ Bolt Optimization: In-memory cache and promise tracker to prevent redundant network requests
// Impact: Reduces network requests for category quotes from O(N) to O(1) where N is number of categories visited
// Allows concurrent fetches to share the same promise rather than initiating multiple requests
let quotesCache: Record<string, CategoryQuote[]> | null = null;
let fetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!quotesCache) {
      if (!fetchPromise) {
        fetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then(res => res.json())
          .then(data => {
            quotesCache = data;
            return data;
          })
          .catch(error => {
            fetchPromise = null; // Clear rejected promise so subsequent calls can retry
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


