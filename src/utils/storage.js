const STORAGE_KEY = 'portionprofit_recipes';
const SETTINGS_KEY = 'portionprofit_settings';

export const recipeStorage = {
  getAll: () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  getById: (id) => {
    const recipes = recipeStorage.getAll();
    return recipes.find((r) => r.id === id);
  },

  save: (recipe) => {
    const recipes = recipeStorage.getAll();
    const existingIndex = recipes.findIndex((r) => r.id === recipe.id);

    if (existingIndex >= 0) {
      recipes[existingIndex] = recipe;
    } else {
      recipes.push(recipe);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
    return recipe;
  },

  delete: (id) => {
    const recipes = recipeStorage.getAll();
    const filtered = recipes.filter((r) => r.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  clear: () => {
    localStorage.removeItem(STORAGE_KEY);
  },
};

export const settingsStorage = {
  get: () => {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data
      ? JSON.parse(data)
      : {
          defaultProfitMargin: 50,
          defaultOverhead: 0,
          currency: 'USD',
        };
  },

  save: (settings) => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    return settings;
  },
};

export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};