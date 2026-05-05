# 🎯 Quick Start Guide

Get your portfolio running locally in 3 simple steps!

## Prerequisites
- Download and install [Node.js](https://nodejs.org/) (includes npm)
- A code editor like [VS Code](https://code.visualstudio.com/)

## Step 1: Install Dependencies
Open terminal/command prompt in the project directory and run:
```bash
npm install
```
This downloads all required packages.

## Step 2: Start Development Server
```bash
npm run dev
```
Your site opens automatically at `http://localhost:3000`

## Step 3: Start Editing!
- Edit files in `src/` folder
- Changes auto-refresh in browser
- Press `Ctrl+C` to stop the server

---

## Making Changes

### Update Your Name & Title
Edit `src/pages/Home.jsx`:
```javascript
<h1 className="name">Your Name Here</h1>
<p className="title">Your Title Here</p>
```

### Add a New Project
Edit `src/pages/Projects.jsx` and add to the `projects` array:
```javascript
{
  id: 7,
  title: 'My Awesome Project',
  description: 'Project description here',
  image: 'image-url',
  technologies: ['React', 'Node.js'],
  category: 'frontend',
  github: 'github-link',
  live: 'live-link'
}
```

### Change Colors
Edit `src/styles/global.css` - look for CSS variables section:
```css
:root {
  --accent-color: #3b82f6;  /* Change this to your color */
  /* ... */
}
```

### Update Social Links
Edit `src/pages/Home.jsx` and `src/pages/Contact.jsx` social link sections.

---

## File Structure Quick Reference

```
src/
├── components/     ← Reusable parts (buttons, cards)
├── pages/          ← Main sections (home, about, projects)
├── styles/         ← CSS files
├── App.jsx         ← Main component
└── main.jsx        ← Entry point
```

---

## Available Commands

```bash
npm run dev      # Run development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Check code quality
```

---

## Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- --port 3001
```

**Changes not showing?**
- Hard refresh: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
- Check browser console for errors: `F12`

**npm command not found?**
- Reinstall Node.js from [nodejs.org](https://nodejs.org/)

---

## Next Steps
1. ✅ Run `npm install` and `npm run dev`
2. ✅ Customize with your information
3. ✅ Add your projects
4. ✅ Deploy on Netlify or Vercel (see DEPLOYMENT.md)

---

**Tip:** Use VS Code's built-in terminal (`Ctrl+`) for easier workflow!
