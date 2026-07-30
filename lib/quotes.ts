import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ Bolt: Cache network requests for static quotes data to prevent redundant fetches.
// Impact: Eliminates duplicate requests when multiple components request quotes simultaneously,
// and reduces latency on subsequent client-side navigation.
let cachedQuotesByCategoryData: Record<string, CategoryQuote[]> | null = null;
let fetchQuotesPromise: Promise<Record<string, CategoryQuote[]>> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!cachedQuotesByCategoryData) {
      if (!fetchQuotesPromise) {
        fetchQuotesPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then((res) => res.json())
          .then((data) => {
            cachedQuotesByCategoryData = data;
            return data;
          })
          .catch((err) => {
            fetchQuotesPromise = null;
            throw err;
          });
      }
      await fetchQuotesPromise;
    }

    const data = cachedQuotesByCategoryData || {};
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


