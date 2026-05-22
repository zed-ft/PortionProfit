import React, { useState, useEffect } from 'react';
import { settingsStorage, recipeStorage } from '../utils/storage';
import { Settings as SettingsIcon, Trash2, Check } from 'lucide-react';

export default function Settings() {
  const [settings, setSettings] = useState({
    defaultProfitMargin: 50,
    defaultOverhead: 0,
    currency: 'USD',
  });
  const [saveStatus, setSaveStatus] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const saved = settingsStorage.get();
    setSettings(saved);
  }, []);

  const handleSaveSettings = () => {
    settingsStorage.save(settings);
    setSaveStatus('✓ Settings saved successfully!');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  const handleDeleteAllRecipes = () => {
    if (showDeleteConfirm) {
      recipeStorage.clear();
      setShowDeleteConfirm(false);
      setSaveStatus('✓ All recipes deleted!');
      setTimeout(() => setSaveStatus(''), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-cream p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-charcoal mb-2">Settings</h1>
        <p className="text-light-gray">Customize your PortionProfit experience.</p>
      </div>

      <div className="max-w-2xl">
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          <div className="bg-charcoal text-cream p-6 flex items-center gap-3">
            <SettingsIcon className="w-6 h-6 text-sage" />
            <h2 className="text-xl font-bold">General Settings</h2>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-charcoal mb-3">
                Default Currency
              </label>
              <select
                value={settings.currency}
                onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                className="w-full px-4 py-2 border-2 border-light-gray rounded-lg focus:border-sage focus:bg-cream/50"
              >
                <option>USD</option>
                <option>EUR</option>
                <option>GBP</option>
                <option>CAD</option>
                <option>AUD</option>
                <option>JPY</option>
                <option>INR</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-semibold text-charcoal">
                  Default Profit Margin
                </label>
                <span className="text-lg font-bold text-sage">{settings.defaultProfitMargin}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                value={settings.defaultProfitMargin}
                onChange={(e) =>
                  setSettings({ ...settings, defaultProfitMargin: Number(e.target.value) })
                }
                className="w-full h-3 bg-light-gray rounded-lg appearance-none cursor-pointer accent-sage"
              />
              <div className="flex justify-between text-xs text-light-gray mt-2">
                <span>10%</span>
                <span>90%</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-charcoal mb-3">
                Default Overhead Cost
              </label>
              <div className="flex items-center gap-2">
                <span className="text-charcoal font-semibold">$</span>
                <input
                  type="number"
                  value={settings.defaultOverhead}
                  onChange={(e) =>
                    setSettings({ ...settings, defaultOverhead: parseFloat(e.target.value) || 0 })
                  }
                  step="0.01"
                  min="0"
                  className="flex-1 px-4 py-2 border-2 border-light-gray rounded-lg focus:border-sage focus:bg-cream/50"
                />
              </div>
              <p className="text-xs text-light-gray mt-2">
                Applied to all new recipes by default
              </p>
            </div>

            <button
              onClick={handleSaveSettings}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-sage text-charcoal font-bold rounded-lg hover:bg-sage/90 transition-all"
            >
              <Check className="w-5 h-5" />
              Save Settings
            </button>
            {saveStatus === '✓ Settings saved successfully!' && (
              <div className="text-center text-sage font-semibold animate-fadeIn">
                {saveStatus}
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden border-2 border-red-200">
          <div className="bg-red-600 text-white p-6 flex items-center gap-3">
            <Trash2 className="w-6 h-6" />
            <h2 className="text-xl font-bold">Danger Zone</h2>
          </div>

          <div className="p-6">
            <p className="text-charcoal mb-4">
              Permanently delete all saved recipes. This action cannot be undone.
            </p>

            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full px-6 py-3 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-all"
              >
                Delete All Recipes
              </button>
            ) : (
              <div className="space-y-3">
                <p className="text-red-600 font-semibold text-sm">
                  ⚠️ Are you sure? This will permanently delete all {recipeStorage.getAll().length} recipes.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="flex-1 px-4 py-2 bg-gray-300 text-charcoal font-semibold rounded-lg hover:bg-gray-400 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteAllRecipes}
                    className="flex-1 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-all"
                  >
                    Confirm Delete
                  </button>
                </div>
              </div>
            )}
            {saveStatus === '✓ All recipes deleted!' && (
              <div className="mt-3 text-center text-red-600 font-semibold animate-fadeIn">
                {saveStatus}
              </div>
            )}
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-6 border border-blue-200 mt-6">
          <p className="text-sm text-blue-800 mb-2">
            <span className="font-bold">ℹ️ Data Storage:</span> All your recipes and settings are stored
            locally in your browser. They will not be shared or sent to any server.
          </p>
          <p className="text-sm text-blue-800">
            <span className="font-bold">📱 Cross-Device:</span> Data is device-specific. To use PortionProfit on another
            device, your recipes won't automatically sync.
          </p>
        </div>
      </div>
    </div>
  );
}