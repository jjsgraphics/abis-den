/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte,md,mdx}'],
  theme: {
    extend: {
      colors: {
        // Backgrounds
        bg: '#FAF6F0',
        surface: '#FFFFFF',
        'surface-2': '#FCF1F4',

        // Primary teal (from Abi's chosen palette)
        teal: {
          DEFAULT: '#5BC0CC',
          dark: '#3FA3B0',
          light: '#C3E8EE',
          softest: '#E8F5F7',
        },

        // Soft pink accent
        pink: {
          DEFAULT: '#F5C9D5',
          dark: '#E89BB0',
          light: '#FCE4EB',
          softest: '#FDF1F4',
        },

        // Butter cream for warmth
        cream: {
          DEFAULT: '#FFE5A0',
          light: '#FFF5D8',
        },

        // Text
        ink: {
          DEFAULT: '#1F1530',
          2: '#5C4E70',
          3: '#9889A3',
        },

        // Borders / lines
        line: 'rgba(31, 21, 48, 0.10)',
      },
      fontFamily: {
        display: ['Bricolage Grotesque', 'system-ui', 'sans-serif'],
        sans: ['Hanken Grotesk', 'system-ui', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      },
      borderRadius: {
        sm: '10px',
        md: '18px',
        lg: '26px',
      },
      boxShadow: {
        card: '5px 5px 0 #5BC0CC',
        'card-hover': '7px 7px 0 #F5C9D5',
        cta: '3px 3px 0 #1F1530',
        'cta-hover': '5px 5px 0 #1F1530',
      },
      maxWidth: {
        wrap: '1240px',
      },
    },
  },
  plugins: [],
};
