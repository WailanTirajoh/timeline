// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";

// Your custom configs here
export default withNuxt({
  files: ["**/*.vue"],
  rules: {
    "vue/html-self-closing": [
      "error",
      {
        html: {
          void: "any",
          normal: "never",
          component: "always",
        },
      },
    ],
  },
});
