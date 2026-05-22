import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function MarginAnalytics({
  totalRawCost,
  overhead,
  onOverheadChange,
  profitMargin,
  onProfitMarginChange,
  currentServings,
  totalProduceCost,
  costPerServing,
  sellingPrice,
  projectedProfit,
}) {
  const profitPerServing = sellingPrice - costPerServing;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden sticky top-8">
      {/* Header */}
      <div className="bg-charcoal text-cream p-6 flex items-center gap-3">
        <TrendingUp className="w-6 h-6 text-sage" />
        <h2 className="text-xl font-bold">Margin Analytics</h2>
      </div>

      <div className="p-6 space-y-6">
        {/* Raw Costs */}
        <div className="bg-cream/50 rounded-lg p-4 border-l-4 border-sage">
          <p className="text-sm text-light-gray mb-1">Total Raw Ingredient Cost</p>
          <p className="text-2xl font-bold text-charcoal">${totalRawCost.toFixed(2)}</p>
        </div>

        {/* Overhead */}
        <div>
          <label className="block text-sm font-semibold text-charcoal mb-3">
            Fixed Overhead Cost
          </label>
          <div className="flex items-center gap-2">
            <span className="text-charcoal font-semibold">$</span>
            <input
              type="number"
              value={overhead}
              onChange={(e) => onOverheadChange(parseFloat(e.target.value) || 0)}
              step="0.01"
              min="0"
              placeholder="0.00"
              className="flex-1 px-4 py-2 border-2 border-light-gray rounded-lg focus:border-warm-gold focus:bg-cream/50"
            />
          </div>
          <p className="text-xs text-light-gray mt-2">
            e.g., packaging, electricity, labor
          </p>
        </div>

        {/* Total Produce Cost */}
        <div className="bg-warm-gold/20 rounded-lg p-4 border-l-4 border-warm-gold">
          <p className="text-sm text-light-gray mb-1">Total Cost to Produce</p>
          <p className="text-2xl font-bold text-charcoal">${totalProduceCost.toFixed(2)}</p>
        </div>

        {/* Profit Margin Slider */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="block text-sm font-semibold text-charcoal">
              Target Profit Margin
            </label>
            <span className="text-2xl font-bold text-sage">{profitMargin}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="90"
            value={profitMargin}
            onChange={(e) => onProfitMarginChange(Number(e.target.value))}
            className="w-full h-3 bg-light-gray rounded-lg appearance-none cursor-pointer accent-sage"
          />
          <div className="flex justify-between text-xs text-light-gray mt-2">
            <span>10%</span>
            <span>90%</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t-2 border-light-gray"></div>

        {/* Cost Per Serving */}
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-light-gray font-semibold">
            Per Serving
          </p>
          <div className="bg-cream/50 rounded-lg p-3 border border-light-gray">
            <p className="text-xs text-light-gray">Cost</p>
            <p className="text-xl font-bold text-charcoal">${costPerServing.toFixed(2)}</p>
          </div>
        </div>

        {/* Recommended Selling Price */}
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-light-gray font-semibold">
            Recommended Selling Price
          </p>
          <div className="bg-sage/20 rounded-lg p-3 border-2 border-sage">
            <p className="text-xs text-light-gray">Per Serving</p>
            <p className="text-3xl font-bold text-sage">${sellingPrice.toFixed(2)}</p>
          </div>
          <div className="bg-green-100 rounded-lg p-3 border border-green-300">
            <p className="text-xs text-light-gray">Profit per Serving</p>
            <p className="text-xl font-bold text-green-700">${profitPerServing.toFixed(2)}</p>
          </div>
        </div>

        {/* Total Projected Profit */}
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wide text-light-gray font-semibold">
            Total Projected Profit ({currentServings} servings)
          </p>
          <div className="bg-green-100 rounded-lg p-4 border-l-4 border-green-500">
            <p className="text-sm text-light-gray mb-1">Total Revenue</p>
            <p className="text-2xl font-bold text-green-700">${(sellingPrice * currentServings).toFixed(2)}</p>
            <p className="text-xs text-light-gray mt-2">Cost: ${totalProduceCost.toFixed(2)}</p>
            <p className="text-xs text-light-gray">Profit: ${projectedProfit.toFixed(2)}</p>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 rounded-lg p-3 border border-blue-200 text-xs text-blue-800">
          <p className="font-semibold mb-1">💡 Tip</p>
          <p>
            Adjust the scale factor at the top to see how costs and profits change across different batch sizes.
          </p>
        </div>
      </div>
    </div>
  );
}