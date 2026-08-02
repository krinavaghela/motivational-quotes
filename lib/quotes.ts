import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// Singleton cache and promise tracker to prevent redundant network requests
let quotesCachePromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!quotesCachePromise) {
      quotesCachePromise = fetch(`${basePath}/data/quotesByCategory.json`)
        .then((response) => response.json())
        .catch((error) => {
          // Clear the tracker on failure so it can be retried later
          quotesCachePromise = null;
          throw error;
        });
    }

    const data = await quotesCachePromise;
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


