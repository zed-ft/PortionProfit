# PortionProfit 🍰

A beautiful, modern web application designed for home bakers and independent chefs to calculate recipe costs and scale portions.

## Features ✨

### 🎯 Core Functionality
- **Recipe Builder**: Create and manage recipes with detailed ingredient tracking
- **Automatic Scaling**: Instantly scale recipes up or down with proportional ingredient calculations
- **Cost Analytics**: Track raw ingredient costs and analyze profit margins
- **Local Storage**: All data persists in your browser - no server required

### 📊 Dashboard
- View all saved recipes at a glance
- See total costs and cost-per-serving metrics
- Quick actions to duplicate or delete recipes
- Summary statistics

### 🧮 Recipe Builder
- Enter recipe name and base servings
- Add unlimited ingredients with quantity and cost tracking
- Scale recipes with an interactive target servings input
- Real-time scaled quantity display

### 💰 Margin Analytics
- **Raw Cost Calculation**: Automatically sum all ingredient costs
- **Overhead Management**: Include fixed costs (packaging, labor, electricity)
- **Profit Margin Slider**: Set target margins from 10% to 90%
- **Price Recommendations**: Calculate ideal selling price per serving
- **Profit Projection**: Visualize total projected profit for batch sizes

### ⚙️ Settings
- Customize default profit margin
- Set default overhead costs
- Choose preferred currency
- Clear all data safely

## Design Philosophy 🎨

PortionProfit features:
- **Warm, Professional Color Palette**: Cream (#F5F1E8), Charcoal (#2C2C2C), Sage Green (#9DBF8C), Warm Gold (#D4A574)
- **Minimalist UI**: Clean, uncluttered interface focused on usability
- **Smooth Animations**: Elegant transitions for adding ingredients and navigation
- **Fully Responsive**: Works beautifully on desktop, tablet, and mobile devices
- **Accessibility**: Clear contrast, readable fonts, keyboard navigation support

## Tech Stack 🛠️

- **React 18**: Modern UI library
- **Vite**: Fast, next-generation build tool
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful SVG icons
- **LocalStorage API**: Client-side data persistence

## Getting Started 🚀

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/zed-ft/PortionProfit.git
cd PortionProfit

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
npm run preview
```

## Usage Guide 📖

### Creating a Recipe
1. Navigate to **Recipe Builder**
2. Enter your recipe name and base servings
3. Add ingredients with their quantities, units, and costs
4. Watch the margin analytics panel update in real-time

### Scaling a Recipe
1. In Recipe Builder, change the "Target Servings" value
2. See the scale factor multiply your ingredients automatically
3. Scaled quantities appear next to each ingredient

### Analyzing Profitability
1. Set your fixed overhead costs (packaging, labor, etc.)
2. Use the profit margin slider to set your target margin
3. Review recommended selling price and projected profit
4. Adjust servings to see how profitability scales

### Managing Recipes
- **Save**: Click "Save Recipe" to persist changes
- **Duplicate**: Use the duplicate button on Dashboard to copy recipes
- **Delete**: Remove recipes from the Dashboard with one click

## Data Storage 💾

PortionProfit uses browser LocalStorage to persist:
- All recipe data (ingredients, costs, servings)
- User settings (profit margin, overhead, currency)
- No data is sent to servers - everything stays on your device

**Note**: Data is device-specific. To use the same recipes on another device, you'll need to create them again.

## Responsive Design 📱

- **Desktop**: Full 3-column layout with sticky analytics panel
- **Tablet**: Optimized column layout
- **Mobile**: Stacked layout with collapsible sidebar
- All interactions remain smooth and intuitive

## Browser Support 🌐

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements 🔮

Potential features for future versions:
- Cloud sync across devices
- Recipe templates and library
- Export recipes as PDF
- Team collaboration features
- Advanced analytics and reporting
- Ingredient database with live pricing
- Recipe versioning and history
- Multi-currency support with conversion

## Contributing 🤝

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License 📄

This project is licensed under the MIT License.

## Support 💬

Have questions or found a bug? Please open an issue on GitHub!

## Credits 🙏

Built with passion for home bakers and independent chefs everywhere.

---

**PortionProfit** - Making recipe costing simple, beautiful, and profitable. 🧁✨
