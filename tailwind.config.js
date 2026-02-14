/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primaryTitle': '#1E40AF',
        'primaryContent': '#FBBF24',
        'primarySubcontent': '#10B981',
        'primaryBase': '#F3F4F6',
        'primaryAccent': '#111827',
        'primaryBg': '#6B7280',
    },
  },
},
  plugins: [],
}

