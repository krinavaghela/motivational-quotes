import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ Bolt: Cache static JSON fetch with a promise tracker to avoid redundant network requests
let quotesCache: Record<string, CategoryQuote[]> | null = null;
let quotesFetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!quotesCache) {
      if (!quotesFetchPromise) {
        quotesFetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then((response) => response.json())
          .catch((error) => {
            // ⚡ Bolt: Clear the promise so subsequent calls can retry instead of permanently caching the failure
            quotesFetchPromise = null;
            throw error;
          });
      }
      quotesCache = await quotesFetchPromise;
    }
    
    const categoryQuotes = quotesCache[category] || [];
    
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


