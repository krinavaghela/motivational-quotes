import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// In-memory cache and promise tracker to prevent redundant network requests
let quotesCache: Record<string, CategoryQuote[]> | null = null;
let fetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    // If we already have a successful fetch cached, use it
    if (quotesCache) {
      const categoryQuotes = quotesCache[category] || [];
      return categoryQuotes.map((q: CategoryQuote) => ({
        _id: q.id,
        content: q.quote,
        author: q.author,
        tags: [category],
      }));
    }

    // If a fetch is not already in progress, start one
    if (!fetchPromise) {
      fetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
        .then((response) => response.json())
        .then((data) => {
          quotesCache = data;
          return data;
        })
        .catch((error) => {
          // Clear the promise tracker on failure so subsequent calls retry
          fetchPromise = null;
          throw error;
        });
    }

    // Wait for the in-progress (or just started) fetch to complete
    const data = await fetchPromise;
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
