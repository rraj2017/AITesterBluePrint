export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        wishlist: '#6b7280',   // Gray
        applied: '#3b82f6',    // Blue
        followup: '#8b5cf6',   // Purple
        interview: '#eab308',  // Yellow
        offer: '#22c55e',      // Green
        rejected: '#ef4444',   // Red
      }
    },
  },
  plugins: [],
}
