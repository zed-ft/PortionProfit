import React, { useState, useEffect } from 'react';
import { recipeStorage } from '../utils/storage';
import { Trash2, Copy, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const saved = recipeStorage.getAll();
    setRecipes(saved);
  }, []);

  const deleteRecipe = (id) => {
    recipeStorage.delete(id);
    setRecipes(recipeStorage.getAll());
  };

  const duplicateRecipe = (recipe) => {
    const newRecipe = {
      ...recipe,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: `${recipe.name} (Copy)`,
    };
    recipeStorage.save(newRecipe);
    setRecipes(recipeStorage.getAll());
  };

  const calculateTotalCost = (ingredients) => {
    return ingredients.reduce((sum, ing) => sum + (Number(ing.cost) || 0), 0);
  };

  const calculateCostPerServing = (recipe) => {
    const totalCost = calculateTotalCost(recipe.ingredients);
    return totalCost / (recipe.currentServings || recipe.baseServings || 1);
  };

  return (
    <div className="min-h-screen bg-cream p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-charcoal mb-2">Dashboard</h1>
        <p className="text-light-gray">Welcome back! Here are your saved recipes.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-sage">
          <p className="text-light-gray text-sm mb-2">Total Recipes</p>
          <p className="text-3xl font-bold text-charcoal">{recipes.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-warm-gold">
          <p className="text-light-gray text-sm mb-2">Total Raw Cost</p>
          <p className="text-3xl font-bold text-charcoal">
            ${recipes.reduce((sum, r) => sum + calculateTotalCost(r.ingredients), 0).toFixed(2)}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-charcoal">
          <p className="text-light-gray text-sm mb-2">Avg Cost/Serving</p>
          <p className="text-3xl font-bold text-charcoal">
            ${recipes.length > 0
              ? (recipes.reduce((sum, r) => sum + calculateCostPerServing(r), 0) / recipes.length).toFixed(2)
              : '0.00'}
          </p>
        </div>
      </div>

      {/* Recipes List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-charcoal text-cream p-6 flex items-center gap-3">
          <TrendingUp className="w-6 h-6 text-sage" />
          <h2 className="text-xl font-bold">Your Recipes</h2>
        </div>

        {recipes.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-light-gray mb-4">No recipes yet. Create your first recipe!</p>
            <div className="inline-block bg-cream text-charcoal px-6 py-3 rounded-lg font-medium">
              Go to Recipe Builder →
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-light-gray">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold text-charcoal">Recipe Name</th>
                  <th className="px-6 py-4 text-left font-semibold text-charcoal">Servings</th>
                  <th className="px-6 py-4 text-left font-semibold text-charcoal">Ingredients</th>
                  <th className="px-6 py-4 text-left font-semibold text-charcoal">Total Cost</th>
                  <th className="px-6 py-4 text-left font-semibold text-charcoal">Cost/Serving</th>
                  <th className="px-6 py-4 text-center font-semibold text-charcoal">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-gray">
                {recipes.map((recipe) => (
                  <tr key={recipe.id} className="hover:bg-cream/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-charcoal">{recipe.name}</td>
                    <td className="px-6 py-4 text-light-gray">
                      {recipe.currentServings || recipe.baseServings} servings
                    </td>
                    <td className="px-6 py-4 text-light-gray">
                      {recipe.ingredients?.length || 0} ingredients
                    </td>
                    <td className="px-6 py-4 font-semibold text-sage">
                      ${calculateTotalCost(recipe.ingredients).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 font-semibold text-warm-gold">
                      ${calculateCostPerServing(recipe).toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => duplicateRecipe(recipe)}
                          className="p-2 text-warm-gold hover:bg-warm-gold/20 rounded-lg transition-all"
                          title="Duplicate"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteRecipe(recipe.id)}
                          className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-all"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}