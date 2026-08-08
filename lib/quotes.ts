import { Quote } from './utils';

export interface CategoryQuote {
  id: string;
  quote: string;
  author: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// Shared promise tracker for caching the static JSON fetch.
// This prevents redundant network requests and handles concurrent fetch calls.
let quotesDataPromise: Promise<any> | null = null;

export const fetchQuotesByCategory = async (category: string): Promise<Quote[]> => {
  try {
    if (!quotesDataPromise) {
      quotesDataPromise = fetch(`${basePath}/data/quotesByCategory.json`)
        .then((response) => response.json())
        .catch((error) => {
          quotesDataPromise = null; // Clear rejected promise so future calls can retry
          throw error;
        });
    }

    const data = await quotesDataPromise;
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


