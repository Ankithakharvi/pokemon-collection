const KEY = 'my_pokemon_collection';

export const getCollection = () => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveCollection = (collection) => {
  localStorage.setItem(KEY, JSON.stringify(collection));
};
