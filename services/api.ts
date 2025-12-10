import { News } from '@/types';
import axios from 'axios';

const API_KEY = 'd97b0b5713b240aab73a782a97a83803';
const BASE_URL = 'https://newsapi.org/v2/everything';

export const fetchNews = async (city: string): Promise<News[]> => {
  try {
    const response = await axios.get(`${BASE_URL}`, {
      params: {
        q: city,
        apiKey: API_KEY,
        sortBy: 'publishedAt',
        language: 'en',
      },
    });

    if (response.data.status === 'ok' && Array.isArray(response.data.articles)) {
      const articles = response.data.articles.map((article: any) => ({
        title: article.title || 'No Title',
        description: article.description || '',
        image: article.urlToImage || null,
        url: article.url || '',
        date: article.publishedAt || new Date().toISOString(),
        source: {
          name: article.source?.name || 'Unknown Source'
        }
      })).filter((article: News) => article.title !== '[Removed]');

      return articles;
    }
    return [];
  } catch (error: any) {
    return [];
  }
};
