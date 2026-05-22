import React from 'react';
import { BarChart3, UtensilsCrossed, Settings, ChefHat } from 'lucide-react';

export default function Sidebar({ currentPage, onNavigate }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'recipe-builder', label: 'Recipe Builder', icon: UtensilsCrossed },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-charcoal text-cream shadow-lg flex flex-col md:w-56 sm:w-16 transition-all duration-300">
      {/* Logo Section */}
      <div className="p-6 border-b border-light-gray/20 flex items-center gap-3">
        <ChefHat className="w-8 h-8 text-sage hidden sm:block" />
        <h1 className="text-2xl font-bold text-warm-gold hidden sm:block">
          PortionProfit
        </h1>
        <ChefHat className="w-8 h-8 text-sage sm:hidden" />
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-sage text-charcoal shadow-lg'
                  : 'text-cream hover:bg-charcoal/50'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-charcoal' : 'group-hover:text-sage'}`} />
              <span className="hidden sm:inline font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-light-gray/20 text-center">
        <p className="text-xs text-light-gray/60 hidden sm:block">
          v1.0.0
        </p>
      </div>
    </aside>
  );
}