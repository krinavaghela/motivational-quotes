import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

let quotesCachePromise: Promise<any> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!quotesCachePromise) {
      // ⚡ Bolt: Cache the fetch promise to avoid redundant network requests for static JSON data.
      // This prevents multiple components requesting different categories concurrently from triggering N+1 requests.
      quotesCachePromise = fetch(`${basePath}/data/quotesByCategory.json`)
        .then((response) => response.json())
        .catch((error) => {
          // Clear the tracker on error so subsequent attempts can retry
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


