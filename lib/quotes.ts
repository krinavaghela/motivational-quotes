import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ Bolt Optimization: In-memory singleton cache and shared promise tracker
// Prevents redundant network requests and concurrent fetch races for the same static JSON file.
let quotesDataCache: Record<string, CategoryQuote[]> | null = null;
let fetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!quotesDataCache) {
      if (!fetchPromise) {
        fetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then(res => res.json())
          .catch(error => {
            fetchPromise = null; // Clear promise so subsequent calls can retry
            throw error;
          });
      }
      quotesDataCache = await fetchPromise;
    }
    
    // Non-null assertion needed as TS cannot safely narrow across async boundary
    const data = quotesDataCache!;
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


