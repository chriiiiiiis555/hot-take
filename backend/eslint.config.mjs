import eslintRecommended from "eslint/conf/eslint-recommended.js";
import prettierRecommended from "eslint-config-prettier/esm.js";

export default [
  {
    ...eslintRecommended,
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: "module"
    },
    rules: {
      // hier kannst du später eigene Regeln hinzufügen
    }
  },
  {
    ...prettierRecommended,
    files: ["**/*.js"]
  }
];

