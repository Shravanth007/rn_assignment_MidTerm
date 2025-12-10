import { News } from '@/types';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BOOKMARKS_KEY = 'city-pulse-bookmarks';
const CITY_KEY = 'city-pulse-selected-city';

export const saveBookmark = async (article: News) => {
  try {
    const bookmarks = await getBookmarks();
    const newBookmarks = [...bookmarks, article];
    await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(newBookmarks));
  } catch (e) {
    // Ignore error
  }
};

export const removeBookmark = async (articleUrl: string) => {
  try {
    const bookmarks = await getBookmarks();
    const newBookmarks = bookmarks.filter((b) => b.url !== articleUrl);
    await AsyncStorage.setItem(BOOKMARKS_KEY, JSON.stringify(newBookmarks));
  } catch (e) {
    console.error('Failed to remove bookmark', e);
  }
};

export const getBookmarks = async (): Promise<News[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(BOOKMARKS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Failed to fetch bookmarks', e);
    return [];
  }
};

export const saveSelectedCity = async (city: string) => {
  try {
    await AsyncStorage.setItem(CITY_KEY, city);
  } catch (e) {
    console.error('Failed to save city', e);
  }
};

export const getSelectedCity = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(CITY_KEY);
  } catch (e) {
    console.error('Failed to fetch city', e);
    return null;
  }
};
