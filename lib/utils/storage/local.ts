const getItem = (key: string) => {
  try {
    const value = localStorage.getItem(key);
    if (!value) return null;

    return JSON.parse(value);
  } catch (error) {
    return null;
  }
};

const setItem = (key: string, value: any) =>
  localStorage.setItem(key, JSON.stringify(value));

const removeItem = (key: string) => localStorage.removeItem(key);

export const localStorageUtils = {
  getItem,
  setItem,
  removeItem,
};
