// /ecommerce-frontend/tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
    // content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx,html}"],

    theme: {
      extend: {
        colors: {
          primary: '#3498db',
          'primary-dark': '#2980b9'
        }
      },
    },
    plugins: [],
  };
  


