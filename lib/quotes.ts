import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

let quotesDataCache: Record<string, CategoryQuote[]> | null = null;
let quotesFetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!quotesDataCache) {
      if (!quotesFetchPromise) {
        quotesFetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then(res => res.json())
          .catch(err => {
            quotesFetchPromise = null;
            throw err;
          });
      }
      quotesDataCache = await quotesFetchPromise;
    }
    
    // Type guard to ensure data is not null since TS cannot track across async boundaries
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


