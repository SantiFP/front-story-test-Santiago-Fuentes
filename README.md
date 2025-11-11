# Campaign Management Dashboard

This is a simple React + TypeScript app to manage campaigns. You can add, delete, and view campaigns with their performance metrics.

## Features

- 🆕 Add new campaigns with name, start date, end date, clicks, cost, and revenue.
- 🗑️ Delete campaigns you no longer need.
- 💰 See calculated profit (revenue - cost) for each campaign.
- 📊 Sort campaigns by name, start date, or profit.
- 💾 Data is saved in localStorage, so it stays after refreshing the page.
- 📱 Responsive and clean UI.

## How to run

1. Clone the repo:

git clone https://github.com/SantiFP/front-story-test-Santiago-Fuentes.git

2. Go into the project folder:

cd front-story-test-Santiago-Fuentes

3. Install dependencies:

npm install

4. Start the dev server:

npm run dev

5. Open your browser at the URL shown in the terminal (usually http://localhost:5173).


```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
