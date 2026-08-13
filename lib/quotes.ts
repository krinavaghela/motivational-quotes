import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// ⚡ Bolt Optimization: Prevent redundant network requests for static quotes data.
// This in-memory cache and promise tracker ensure that concurrent and subsequent
// requests for category quotes reuse the same fetch promise and cached data,
// significantly reducing network overhead and improving load times.
let cachedQuotesData: any = null;
let fetchPromise: Promise<any> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!cachedQuotesData) {
      if (!fetchPromise) {
        fetchPromise = fetch(`${basePath}/data/quotesByCategory.json`)
          .then(res => res.json())
          .then(data => {
            cachedQuotesData = data;
            return data;
          })
          .catch(err => {
            fetchPromise = null;
            throw err;
          });
      }
      await fetchPromise;
    }
    
    const data = cachedQuotesData;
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


