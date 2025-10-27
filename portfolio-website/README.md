# Interactive Portfolio Website

A modern, interactive portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Features smooth animations, dark mode toggle, responsive design, and engaging user interactions.

## 🚀 Features

- **Interactive Design**: Smooth animations and transitions using Framer Motion
- **Dark/Light Mode**: Toggle between themes with persistent preferences
- **Responsive Layout**: Optimized for all device sizes
- **Modern UI/UX**: Clean, professional design with gradient accents
- **Performance Optimized**: Built with Next.js for optimal loading speeds
- **Accessibility**: Keyboard navigation and screen reader friendly
- **Interactive Components**: 
  - Animated loading screen
  - Floating background particles
  - Interactive skills cloud with filtering
  - Smooth scrolling navigation
  - Hover effects and micro-interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment Ready**: Vercel, Netlify, or any static hosting

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎨 Customization

### Personal Information
Update the content in `src/app/page.tsx`:
- Name and title in the hero section
- About me description
- Work experience details
- Project information
- Contact details

### Styling
- Colors and themes: Modify `src/app/globals.css`
- Component styles: Update Tailwind classes in components
- Animations: Adjust Framer Motion configurations

### Skills
Update the skills array in `src/components/SkillsCloud.tsx`:
```typescript
const skills: Skill[] = [
  { name: 'Your Skill', level: 90, category: 'frontend' },
  // Add more skills...
];
```

## 📱 Sections

1. **Hero**: Eye-catching introduction with animated profile image
2. **About**: Personal summary with stats and interactive skills cloud
3. **Experience**: Work history with detailed descriptions
4. **Projects**: Featured projects with hover effects
5. **Contact**: Contact form and information
6. **Footer**: Links and credits

## 🎯 Performance Features

- Lazy loading with intersection observer
- Optimized animations with Framer Motion
- Responsive images with Next.js Image component
- Efficient bundle splitting
- SEO optimized with proper meta tags

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy to Vercel
```

### Netlify
```bash
npm run build
# Deploy the `out` folder to Netlify
```

### Other Platforms
```bash
npm run build
npm start
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio. If you make improvements, consider submitting a pull request!

## 📞 Contact

For questions or suggestions, feel free to reach out through the contact form on the website or via email.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS.