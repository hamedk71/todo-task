/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  safelist: [
    // Color picker classes - needed for dynamic class generation
    { pattern: /bg-picker-(red|green|yellow|orange|blue|violet|pink)/ },
    { pattern: /border-picker-(red|green|yellow|orange|blue|violet|pink)/ },
  ],
  theme: {
    extend: {
      colors: {
        // Background colors
        'bg-primary': '#ffffff',
        'bg-secondary': '#fefefe',
        'bg-tertiary': '#f4f8f9',
        'bg-column-end': '#fdfdfd',
        'column-start': '#f4f8f9',
        'column-end': '#fdfdfd',

        // Border and outline
        border: '#e0e7e7',
        'border-light': '#f2f2f2',

        // Text colors
        'text-primary': '#727272',
        'text-focus': '#262626',
        'text-blur': '#b5b5b5', // Inactive text color (lighter)
        'text-active': '#262626', // Active text color

        // Brand colors
        primary: '#319c87',
        'primary-light': '#319c875d',
        'primary-border': '#319c875b',
        secondary: '#f79404',

        // Color picker palette
        'picker-red': '#ed2f2f',
        'picker-orange': '#F2711C',
        'picker-yellow': '#FBBD08',
        'picker-olive': '#B5CC18',
        'picker-green': '#21BA45',
        'picker-teal': '#00B5AD',
        'picker-blue': '#3b84de',
        'picker-violet': '#6435C9',
        'picker-purple': '#A333C8',
        'picker-pink': '#E03997',

        // State colors
        muted: '#b5b5b5',
        danger: 'rgba(172, 6, 6, 0.077)',
        'danger-solid': 'rgba(206, 39, 39, 0.845)',
      },
      fontSize: {
        tiny: '0.75rem', // 12px
        small: '0.875rem', // 14px
      },
    },
  },
  plugins: [],
}
