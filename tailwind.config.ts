import type { Config } from 'tailwindcss'
import tailwindcssAnimate from 'tailwindcss-animate'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Farmers Farm brand palette
        primary: {
          DEFAULT: '#2D6A4F',
          50: '#F0FAF4',
          100: '#D1F0DE',
          200: '#A3E2BD',
          300: '#74D49C',
          400: '#52B788',
          500: '#2D6A4F',
          600: '#245A42',
          700: '#1B4332',
          800: '#122B20',
          900: '#09140F',
          foreground: '#FFFFFF',
        },
        green: {
          50: '#F0FAF4',
          100: '#D1F0DE',
          200: '#A3E2BD',
          300: '#74D49C',
          400: '#52B788',
          500: '#40916C',
          600: '#2D6A4F',
          700: '#1B4332',
          800: '#122B20',
          900: '#09140F',
        },
        accent: {
          DEFAULT: '#95D5B2',
          foreground: '#1B4332',
        },
        farm: {
          green: '#2D6A4F',
          'light-green': '#52B788',
          'pale-green': '#95D5B2',
          mint: '#D8F3DC',
          dark: '#1B4332',
          bg: '#F8FFF9',
          cream: '#FEFAE0',
          orange: '#F4A261',
          gold: '#E9C46A',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-dm-sans)', 'DM Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 50%, #40916C 100%)',
        'card-gradient': 'linear-gradient(135deg, #F0FAF4 0%, #D8F3DC 100%)',
        'farm-gradient': 'linear-gradient(180deg, #F8FFF9 0%, #D8F3DC 100%)',
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
        'slide-in': 'slide-in 0.3s ease-out',
        'bounce-in': 'bounce-in 0.6s cubic-bezier(0.68,-0.55,0.265,1.55)',
        'pulse-green': 'pulse-green 2s infinite',
        float: 'float 3s ease-in-out infinite',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-up': {
          from: { transform: 'translateY(30px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-in': {
          from: { transform: 'translateX(-20px)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        'bounce-in': {
          from: { transform: 'scale(0.3)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        'pulse-green': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(45, 106, 79, 0.4)' },
          '50%': { boxShadow: '0 0 0 10px rgba(45, 106, 79, 0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      boxShadow: {
        farm: '0 4px 20px rgba(45, 106, 79, 0.15)',
        'farm-lg': '0 10px 40px rgba(45, 106, 79, 0.2)',
        card: '0 2px 15px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 30px rgba(45, 106, 79, 0.2)',
      },
    },
  },
  plugins: [tailwindcssAnimate],
}

export default config
