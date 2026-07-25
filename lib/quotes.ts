import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// Cache for static JSON data and a promise tracker to avoid redundant network requests
let cachedQuotesData: Record<string, CategoryQuote[]> | null = null;
let fetchQuotesPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!cachedQuotesData) {
      if (!fetchQuotesPromise) {
        fetchQuotesPromise = fetch(`${basePath}/data/quotesByCategory.json`).then(res => res.json());
      }
      cachedQuotesData = await fetchQuotesPromise;
    }
    
    const categoryQuotes = cachedQuotesData[category] || [];
    
    return categoryQuotes.map((q: CategoryQuote) => ({
      _id: q.id,
      content: q.quote,
      author: q.author,
      tags: [category],
    }));
  } catch (error) {
    console.error('Error fetching category quotes:', error);
    fetchQuotesPromise = null; // Allow retry on failure
    return [];
  }
};

export const getRandomQuote = (quotes: Quote[]): Quote | null => {
  if (quotes.length === 0) return null;
  return quotes[Math.floor(Math.random() * quotes.length)];
};
