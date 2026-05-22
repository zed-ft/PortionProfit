import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import { recipeStorage, generateId } from '../utils/storage';
import MarginAnalytics from '../components/MarginAnalytics';

export default function RecipeBuilder() {
  const [recipeName, setRecipeName] = useState('');
  const [baseServings, setBaseServings] = useState(10);
  const [currentServings, setCurrentServings] = useState(10);
  const [ingredients, setIngredients] = useState([
    { id: generateId(), name: '', quantity: '', unit: 'grams', cost: '' },
  ]);
  const [overhead, setOverhead] = useState(0);
  const [profitMargin, setProfitMargin] = useState(50);
  const [saveStatus, setSaveStatus] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const recipeId = params.get('id');
    if (recipeId) {
      const recipe = recipeStorage.getById(recipeId);
      if (recipe) {
        setRecipeName(recipe.name);
        setBaseServings(recipe.baseServings);
        setCurrentServings(recipe.currentServings || recipe.baseServings);
        setIngredients(recipe.ingredients);
        setOverhead(recipe.overhead || 0);
        setProfitMargin(recipe.profitMargin || 50);
      }
    }
  }, []);

  const scaleFactor = currentServings / baseServings;

  const addIngredient = () => {
    setIngredients([...ingredients, { id: generateId(), name: '', quantity: '', unit: 'grams', cost: '' }]);
  };

  const removeIngredient = (id) => {
    setIngredients(ingredients.filter((ing) => ing.id !== id));
  };

  const updateIngredient = (id, field, value) => {
    setIngredients(
      ingredients.map((ing) =>
        ing.id === id ? { ...ing, [field]: value } : ing
      )
    );
  };

  const getScaledQuantity = (quantity) => {
    const num = parseFloat(quantity) || 0;
    return (num * scaleFactor).toFixed(2);
  };

  const totalRawCost = ingredients.reduce((sum, ing) => sum + (parseFloat(ing.cost) || 0), 0);
  const totalProduceCost = totalRawCost + parseFloat(overhead || 0);
  const costPerServing = totalProduceCost / currentServings;
  const sellingPrice = costPerServing / (1 - profitMargin / 100);
  const projectedProfit = (sellingPrice - costPerServing) * currentServings;

  const saveRecipe = () => {
    if (!recipeName.trim()) {
      alert('Please enter a recipe name');
      return;
    }

    const recipe = {
      id: new URLSearchParams(window.location.search).get('id') || generateId(),
      name: recipeName,
      baseServings,
      currentServings,
      ingredients,
      overhead,
      profitMargin,
      createdAt: new Date().toISOString(),
    };

    recipeStorage.save(recipe);
    setSaveStatus('✓ Recipe saved successfully!');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  return (
    <div className="min-h-screen bg-cream p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-charcoal mb-2">Recipe Builder</h1>
        <p className="text-light-gray">Create and scale your recipes with precision.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-charcoal mb-2">
                  Recipe Name
                </label>
                <input
                  type="text"
                  value={recipeName}
                  onChange={(e) => setRecipeName(e.target.value)}
                  placeholder="e.g., Chocolate Cake"
                  className="w-full px-4 py-2 border-2 border-light-gray rounded-lg focus:border-sage focus:bg-cream/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">
                    Base Servings
                  </label>
                  <input
                    type="number"
                    value={baseServings}
                    onChange={(e) => {
                      setBaseServings(parseFloat(e.target.value) || 1);
                      setCurrentServings(parseFloat(e.target.value) || 1);
                    }}
                    min="1"
                    className="w-full px-4 py-2 border-2 border-light-gray rounded-lg focus:border-sage focus:bg-cream/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-charcoal mb-2">
                    Target Servings
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={currentServings}
                      onChange={(e) => setCurrentServings(parseFloat(e.target.value) || baseServings)}
                      min="1"
                      className="flex-1 px-4 py-2 border-2 border-light-gray rounded-lg focus:border-sage focus:bg-cream/50"
                    />
                    <div className="text-sm font-semibold text-sage bg-cream px-3 py-2 rounded-lg whitespace-nowrap">
                      ×{scaleFactor.toFixed(1)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-charcoal">Ingredients</h3>
                <span className="text-sm text-light-gray">{ingredients.length} items</span>
              </div>

              <div className="space-y-3">
                {ingredients.map((ingredient) => (
                  <div
                    key={ingredient.id}
                    className="flex flex-col sm:flex-row gap-2 p-4 bg-cream/50 rounded-lg border-2 border-light-gray hover:border-sage/50 transition-all animate-fadeIn"
                  >
                    <input
                      type="text"
                      placeholder="Ingredient name"
                      value={ingredient.name}
                      onChange={(e) => updateIngredient(ingredient.id, 'name', e.target.value)}
                      className="flex-1 px-3 py-2 border border-light-gray rounded focus:border-sage focus:bg-white"
                    />
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Qty"
                        value={ingredient.quantity}
                        onChange={(e) => updateIngredient(ingredient.id, 'quantity', e.target.value)}
                        step="0.1"
                        className="w-20 px-3 py-2 border border-light-gray rounded focus:border-sage focus:bg-white"
                      />
                      <select
                        value={ingredient.unit}
                        onChange={(e) => updateIngredient(ingredient.id, 'unit', e.target.value)}
                        className="w-24 px-3 py-2 border border-light-gray rounded focus:border-sage focus:bg-white"
                      >
                        <option>grams</option>
                        <option>kg</option>
                        <option>ml</option>
                        <option>cups</option>
                        <option>tbsp</option>
                        <option>tsp</option>
                        <option>pcs</option>
                      </select>
                      <span className="px-3 py-2 text-sm font-semibold text-sage bg-white rounded border border-sage/30">
                        {getScaledQuantity(ingredient.quantity)}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex items-center">
                        <span className="text-sm text-light-gray mr-2">$</span>
                        <input
                          type="number"
                          placeholder="Cost"
                          value={ingredient.cost}
                          onChange={(e) => updateIngredient(ingredient.id, 'cost', e.target.value)}
                          step="0.01"
                          className="w-20 px-3 py-2 border border-light-gray rounded focus:border-sage focus:bg-white"
                        />
                      </div>
                      <button
                        onClick={() => removeIngredient(ingredient.id)}
                        className="p-2 text-red-500 hover:bg-red-100 rounded transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={addIngredient}
                className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 bg-sage text-charcoal font-semibold rounded-lg hover:bg-sage/90 transition-all"
              >
                <Plus className="w-5 h-5" />
                Add Ingredient
              </button>
            </div>

            <button
              onClick={saveRecipe}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-charcoal text-cream font-bold rounded-lg hover:bg-charcoal/90 transition-all shadow-lg"
            >
              <Save className="w-5 h-5" />
              Save Recipe
            </button>
            {saveStatus && (
              <div className="text-center text-sage font-semibold animate-fadeIn">
                {saveStatus}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <MarginAnalytics
            totalRawCost={totalRawCost}
            overhead={overhead}
            onOverheadChange={setOverhead}
            profitMargin={profitMargin}
            onProfitMarginChange={setProfitMargin}
            currentServings={currentServings}
            totalProduceCost={totalProduceCost}
            costPerServing={costPerServing}
            sellingPrice={sellingPrice}
            projectedProfit={projectedProfit}
          />
        </div>
      </div>
    </div>
  );
}