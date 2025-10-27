# 🚀 Interactive Portfolio Website - Setup Guide

## Overview
This is a modern, interactive portfolio website built with React, Tailwind CSS, and Framer Motion. It features smooth animations, hover effects, and a responsive design that works beautifully on all devices.

## ✨ Features

### Interactive Elements
- **Animated Profile Image**: Hover to see scale and rotation effects
- **Interactive Skills Tags**: Hover over skills to see them highlight with smooth color transitions
- **Hover Lift Effects**: All cards lift slightly when you hover over them
- **Smooth Scroll Animations**: Sections fade in and slide up as they appear
- **Staggered Animations**: List items animate in sequence for a polished look
- **Interactive Buttons**: All buttons have hover and tap animations
- **Gradient Backgrounds**: Beautiful gradient effects throughout
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop

### Sections
1. **Profile Sidebar** - Contact info, skills, and downloadable resume link
2. **Summary** - Quick overview with experience stats
3. **Work Experience** - Detailed work history with interactive list items
4. **Projects** - Showcase of key projects with color-coded accents
5. **Tech Stack** - All technologies with interactive hover effects
6. **What I Bring** - Value proposition with icon highlights

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations and interactions
- **PostCSS & Autoprefixer** - CSS processing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```
   Production files will be in the `dist` folder

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 🎨 Customization Guide

### 1. Update Profile Information

Edit `/src/components/ResumeWebsite.jsx`:

**Profile Image**: Replace the avatar URL (line ~42)
```jsx
<img
  src="YOUR_IMAGE_URL_HERE"
  alt="Profile"
  className="w-full h-full object-cover"
/>
```

**Name & Title**: Update lines ~50-55

**Contact Information**: Update lines ~63-85

### 2. Update Skills

Edit the `skills` array (lines ~24-28) with your own skills:
```jsx
const skills = [
  "Your Skill 1", 
  "Your Skill 2", 
  // ... add more
];
```

### 3. Update Work Experience

Edit the Work Experience section (lines ~180-250) with your experience

### 4. Update Projects

Edit the projects array (lines ~260-285) with your own projects

### 5. Update Tech Stack

Edit the tech stack array (lines ~305-315) with your technologies

### 6. Change Colors

The site uses Tailwind's color system. Main colors used:
- `sky-600` / `blue-600` - Primary accent colors
- `slate-50` / `slate-900` - Background and text

To change the color scheme, search and replace these color values throughout the component.

### 7. Add Your Resume PDF

Place your resume PDF in the `/public` folder as `resume.pdf`, or update the links:
- Line ~99 (sidebar button)
- Line ~378 (main section button)

## 🖼️ Adding a Custom Profile Image

### Option 1: Use Local Image
1. Place your image in `/public/` folder (e.g., `profile.jpg`)
2. Update the image src to `/profile.jpg`

### Option 2: Use External URL
1. Upload your image to a hosting service (Imgur, Cloudinary, etc.)
2. Update the image src with the full URL

### Option 3: Keep Avatar Generator (Current)
The site currently uses DiceBear avatars. To generate a new one:
- Change the `seed` parameter in the URL
- Or use a different style: `https://api.dicebear.com/7.x/[STYLE]/svg?seed=[NAME]`
- Available styles: `avataaars`, `bottts`, `personas`, `pixel-art`, etc.

## 🌐 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Then drag and drop the 'dist' folder to Netlify
```

### Deploy to GitHub Pages
1. Update `vite.config.js` to include your repo name:
   ```js
   export default defineConfig({
     base: '/your-repo-name/',
     // ... rest of config
   })
   ```
2. Build: `npm run build`
3. Deploy the `dist` folder to gh-pages branch

## 🎯 Animation Customization

### Adjust Animation Speed
In `ResumeWebsite.jsx`, you can modify:
- `duration` - How long animations take
- `delay` - When animations start
- `staggerChildren` - Gap between child animations

Example:
```jsx
transition={{ duration: 0.6, delay: 0.2 }}
```

### Disable Animations
Remove `framer-motion` imports and replace `motion.*` tags with regular HTML tags.

## 📱 Responsive Breakpoints

The site is responsive with these breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is busy, edit `vite.config.js`:
```js
server: {
  port: 3001 // or any other port
}
```

### Build Errors
1. Clear cache: `rm -rf node_modules && npm install`
2. Update dependencies: `npm update`

### Images Not Loading
- Ensure images are in the `/public` folder
- Use absolute paths starting with `/`
- Check console for 404 errors

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and use this template for your own portfolio!

## 💡 Tips

1. **Test Interactions**: Hover over all elements to see the interactive effects
2. **Mobile First**: Always test on mobile devices or browser dev tools
3. **Performance**: The site is optimized, but large images should be compressed
4. **SEO**: Update `index.html` meta tags for better SEO
5. **Analytics**: Add Google Analytics or Plausible to track visitors

## 🎉 Enjoy!

Your interactive portfolio is ready to impress! Make it your own and showcase your amazing work.

---

**Need Help?** Check out:
- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Framer Motion Docs](https://www.framer.com/motion)
- [Vite Guide](https://vitejs.dev)
