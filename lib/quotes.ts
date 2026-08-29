import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ Bolt Optimization: In-memory cache with shared promise tracker
// to prevent redundant and concurrent network requests for static JSON data.
let cachedQuotesData: Record<string, CategoryQuote[]> | null = null;
let fetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!cachedQuotesData) {
      if (!fetchPromise) {
        fetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then((res) => {
            if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
            return res.json();
          })
          .catch((err) => {
            fetchPromise = null; // Clear rejected promise to allow retries
            throw err;
          });
      }
      cachedQuotesData = await fetchPromise;
    }
    
    // Type guard after await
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