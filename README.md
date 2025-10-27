# 🎨 Interactive Portfolio Website

A beautiful, modern, and interactive portfolio website showcasing professional experience, projects, and skills. Built with React, Tailwind CSS, and Framer Motion for smooth animations and delightful user interactions.

![Portfolio Preview](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.5-38B2AC?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.16.4-ff69b4?style=for-the-badge&logo=framer)

## ✨ Features

- 🎭 **Smooth Animations** - Framer Motion powered interactions
- 🎨 **Modern UI** - Clean, professional design with Tailwind CSS
- 📱 **Fully Responsive** - Perfect on mobile, tablet, and desktop
- ⚡ **Lightning Fast** - Built with Vite for optimal performance
- 🎯 **Interactive Elements** - Hover effects, smooth scrolling, staggered animations
- 🌈 **Gradient Accents** - Beautiful color transitions throughout
- 🔧 **Easy Customization** - Simple to update with your own information

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:3000` to see your portfolio in action!

## 📖 Documentation

For detailed setup, customization, and deployment instructions, see **[SETUP.md](./SETUP.md)**

## 🎯 What's Interactive?

- **Profile Image** - Hover to see scale & rotation effect
- **Skills Tags** - Hover to see color change animation
- **All Cards** - Lift effect on hover
- **List Items** - Slide animation on hover
- **Buttons** - Scale and shadow effects
- **Stats Cards** - Individual hover animations
- **Project Cards** - Expand slightly on hover
- **Section Animations** - Fade in as you scroll

## 🛠️ Built With

- [React](https://react.dev) - UI library
- [Vite](https://vitejs.dev) - Build tool
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Framer Motion](https://www.framer.com/motion) - Animations

## 📝 Customization

1. Update personal information in `/src/components/ResumeWebsite.jsx`
2. Replace profile image (currently using DiceBear avatar generator)
3. Add your resume PDF to `/public/resume.pdf`
4. Modify colors, skills, projects, and experience
5. Customize animations by adjusting Framer Motion parameters

See [SETUP.md](./SETUP.md) for detailed customization guide.

## 🌐 Deployment

This site can be easily deployed to:
- **Vercel** (Recommended - Zero config)
- **Netlify** (Drag & drop the `dist` folder)
- **GitHub Pages** (Static hosting)
- Any static hosting service

## 📦 Project Structure

```
portfolio-website/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   └── ResumeWebsite.jsx
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Dependencies
├── tailwind.config.js  # Tailwind configuration
├── vite.config.js      # Vite configuration
└── SETUP.md           # Detailed setup guide
```

## 🎨 Color Scheme

Primary colors used:
- **Sky/Blue** (`sky-600`, `blue-600`) - Accent colors
- **Slate** (`slate-50` to `slate-900`) - Neutral colors
- **Gradients** - Throughout for modern look

Easy to customize by searching and replacing color values!

## 📸 Screenshots

The portfolio includes:
- **Profile Sidebar** - Contact, skills, resume download
- **Summary Section** - Quick overview with stats
- **Experience Section** - Work history with details
- **Projects Section** - Showcase of key projects
- **Tech Stack** - Technologies and tools
- **Call-to-Action** - Easy ways to get in touch

## 🤝 Contributing

Feel free to fork this project and customize it for your own use! If you make improvements, consider sharing them back.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 💡 Tips

- Test all hover effects to see the interactivity
- Use browser dev tools to test responsive design
- Compress images before adding them
- Update meta tags in `index.html` for SEO
- Add Google Analytics if you want to track visitors

## 🎉 Get Started

```bash
npm install && npm run dev
```

Happy building! Make this portfolio truly yours! 🚀

---

**Made with ❤️ using React, Tailwind CSS, and Framer Motion**
