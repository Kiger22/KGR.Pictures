export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: ['media', 'class'],
  theme: {
    extend: {
      colors: {
        background: 'var(--bg)',
        elevated: 'var(--bg-elevated)',
        foreground: 'var(--fg)',
        accent: 'var(--accent)',
        rose: '#E6B3C4',  // Pink color from PicKgr design
        'rose-light': '#F8C2D7',
        'rose-dark': '#B58AB5',
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'slide-up': 'slide-up 0.3s ease-out forwards',
      }
    }
  }
}