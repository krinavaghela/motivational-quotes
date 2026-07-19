import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ Bolt: Cache for category quotes to avoid redundant network requests and JSON parsing
let quotesByCategoryCache: Record<string, CategoryQuote[]> | null = null;
let quotesByCategoryPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    let data;

    if (quotesByCategoryCache) {
      data = quotesByCategoryCache;
    } else {
      if (!quotesByCategoryPromise) {
        quotesByCategoryPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then(r => r.json())
          .catch(error => {
            // Reset promise on error to allow retrying
            quotesByCategoryPromise = null;
            throw error;
          });
      }
      data = await quotesByCategoryPromise;
      quotesByCategoryCache = data;
    }
    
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


