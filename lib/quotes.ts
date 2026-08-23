import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

let cachedQuotesData: Record<string, CategoryQuote[]> | null = null;
let fetchPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!cachedQuotesData) {
      if (!fetchPromise) {
        // Use a shared promise to handle concurrent requests and avoid redundant fetches
        fetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then((res) => res.json())
          .catch((err) => {
            // Clear promise tracker on rejection so subsequent calls can retry
            fetchPromise = null;
            throw err;
          });
      }
      cachedQuotesData = await fetchPromise;
    }

    const data = cachedQuotesData;
    
    const categoryQuotes = data?.[category] || [];
    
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
