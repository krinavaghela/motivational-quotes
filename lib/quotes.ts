import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ Bolt Optimization: In-memory singleton cache and shared promise tracker
// Prevents redundant network requests for static JSON data across component remounts and concurrent calls
let quotesCache: Record<string, CategoryQuote[]> | null = null;
let quotesFetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!quotesCache) {
      if (!quotesFetchPromise) {
        quotesFetchPromise = fetch(`${basePath}/data/quotesByCategory.json`).then(res => res.json());
      }
      quotesCache = await quotesFetchPromise;
    }
    
    const categoryQuotes = quotesCache![category] || [];
    
    return categoryQuotes.map((q: CategoryQuote) => ({
      _id: q.id,
      content: q.quote,
      author: q.author,
      tags: [category],
    }));
  } catch (error) {
    console.error('Error fetching category quotes:', error);
    // Reset cache state on error so it can be retried
    quotesCache = null;
    quotesFetchPromise = null;
    return [];
  }
};

export const getRandomQuote = (quotes: Quote[]): Quote | null => {
  if (quotes.length === 0) return null;
  return quotes[Math.floor(Math.random() * quotes.length)];
};


