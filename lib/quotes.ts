import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ BOLT OPTIMIZATION: Singleton Cache with Promise Tracker
// What: Caches the parsed JSON data in memory and tracks the in-flight fetch promise.
// Why: Prevents redundant network requests and JSON parsing overhead when fetching static quotes,
//      especially when multiple requests are made concurrently or sequentially.
// Impact: Reduces network calls from N to 1 per session. Reduces main thread blocking from JSON parsing.
// Measurement: Open Network tab and observe `quotesByCategory.json` is fetched only once.
let cachedData: Record<string, CategoryQuote[]> | null = null;
let fetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!cachedData) {
      if (!fetchPromise) {
        fetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then(res => res.json())
          .then(data => {
            cachedData = data;
            fetchPromise = null; // Clear tracker after success
            return data;
          })
          .catch(error => {
            fetchPromise = null; // Crucial: clear tracker on failure to allow retries
            throw error;
          });
      }
      await fetchPromise; // Wait for the shared promise if already in flight
    }
    const data = cachedData || {};
    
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


