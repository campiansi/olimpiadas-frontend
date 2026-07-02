/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Colores base de la marca para usar como text-brand-blue, bg-brand-cyan, etc.
        brand: {
          blue: '#2563eb', // El azul eléctrico (blue-600)
          cyan: '#22d3ee', // El cian vibrante (cyan-400)
          dark: '#020617', // El fondo profundo que usamos en el login
        }
      },
      backgroundImage: {
        // Tu degradado estrella para usar como bg-brand-gradient
        'brand-gradient': 'linear-gradient(to right, #2563eb, #22d3ee)',
      },
      animation: {
        // Animación de brillo para los botones
        'shimmer': 'shimmer 2s infinite linear',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      }
    },
  },
  plugins: [],
}