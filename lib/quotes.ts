import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// Singleton promise tracker to cache the network request for all categories
let quotesCachePromise: Promise<any> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!quotesCachePromise) {
      quotesCachePromise = fetch(`${basePath}/data/quotesByCategory.json`)
        .then(res => res.json())
        .catch(error => {
          quotesCachePromise = null; // Clear cache on failure to allow retries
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


