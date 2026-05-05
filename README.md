## 🚀 Live Demo
[Click here to view project]
https://vercel.com/prateek007380s-projects/portfolio-using-react-task1


# Personal Portfolio Website

A modern, clean, and professional personal portfolio website built with React and Vite. Perfect for showcasing projects, skills, and connecting with potential employers or collaborators.

## 🌟 Features

- **Responsive Design**: Fully responsive across all devices (mobile, tablet, desktop)
- **Modern UI/UX**: Clean, professional design with smooth animations and hover effects
- **Multiple Sections**: Home, About, Skills, Projects, and Contact
- **Reusable Components**: Well-structured React components for maintainability
- **Project Showcase**: Beautiful project cards with filtering capability
- **Contact Form**: Functional contact form with validation
- **Smooth Navigation**: Fixed navigation bar with active section highlighting
- **Deployment Ready**: Optimized for Netlify and Vercel deployment

## 🛠️ Tech Stack

- **React 18.2** - UI library
- **Vite 5.0** - Fast build tool
- **CSS3** - Modern styling with animations
- **React Router** - Navigation (can be added for advanced routing)

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Navigation.jsx
│   │   ├── Button.jsx
│   │   ├── ProjectCard.jsx
│   │   └── SectionTitle.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   └── Contact.jsx
│   ├── styles/             # CSS files
│   │   ├── global.css
│   │   ├── App.css
│   │   ├── Navigation.css
│   │   ├── Button.css
│   │   ├── SectionTitle.css
│   │   ├── ProjectCard.css
│   │   └── pages/
│   │       ├── Home.css
│   │       ├── About.css
│   │       ├── Skills.css
│   │       ├── Projects.css
│   │       └── Contact.css
│   ├── App.jsx
│   └── main.jsx
├── index.html              # HTML entry point
├── vite.config.js         # Vite configuration
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (or navigate to the project directory)
   ```bash
   cd Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```
   This creates an optimized production build in the `dist/` folder.

## 📝 Customization Guide

### 1. Update Personal Information

Edit the content in each page file:

- **[src/pages/Home.jsx](src/pages/Home.jsx)** - Update name, title, and description
- **[src/pages/About.jsx](src/pages/About.jsx)** - Update about section and timeline
- **[src/pages/Skills.jsx](src/pages/Skills.jsx)** - Add your skills and technologies
- **[src/pages/Projects.jsx](src/pages/Projects.jsx)** - Add your projects with details
- **[src/pages/Contact.jsx](src/pages/Contact.jsx)** - Update contact information

### 2. Customize Colors

Edit the CSS variables in [src/styles/global.css](src/styles/global.css):

```css
:root {
  --primary-color: #0f172a;
  --secondary-color: #1e293b;
  --accent-color: #3b82f6;
  --accent-light: #60a5fa;
  /* ... more variables */
}
```

### 3. Update Social Links

Update social media links in:
- [src/pages/Home.jsx](src/pages/Home.jsx) - Social icons in the home section
- [src/pages/Contact.jsx](src/pages/Contact.jsx) - Contact page social links

### 4. Add Project Images

Replace the placeholder images in [src/pages/Projects.jsx](src/pages/Projects.jsx) with your own project screenshots. You can:
- Use local images (place them in a public folder)
- Use external image URLs
- Use services like Unsplash or Pexels for placeholder images

## 🌐 Deployment

### Deploy on Netlify

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-url>
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Select your GitHub repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Custom Domain (Optional)**
   - In Netlify dashboard, go to "Domain settings"
   - Add your custom domain

### Deploy on Vercel

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-url>
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect React/Vite settings
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - In Vercel dashboard, go to "Settings" → "Domains"
   - Add your custom domain

## 📱 Responsive Breakpoints

The portfolio is optimized for:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🎨 Color Scheme

| Element | Color | Hex Code |
|---------|-------|----------|
| Primary Background | Dark Slate | #0f172a |
| Secondary Background | Slate | #1e293b |
| Accent | Blue | #3b82f6 |
| Text Primary | Light Gray | #f1f5f9 |
| Text Secondary | Gray | #cbd5e1 |
| Text Muted | Slate Gray | #94a3b8 |

## ✨ Animation & Effects

The portfolio includes:
- Fade-in animations on page load
- Smooth hover effects on cards and buttons
- Subtle transitions on all interactive elements
- Glow effects on the avatar
- Timeline animation on the about section
- Filter button animations on projects

## 📊 SEO Optimization

- Meta tags in [index.html](index.html)
- Semantic HTML structure
- Descriptive alt text for images
- Fast performance with Vite

## 🔧 Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build locally
npm run lint      # Run ESLint (configure as needed)
```

## 🤝 Contributing

This is your personal portfolio, but feel free to:
- Add more sections
- Customize the design
- Add additional features like a blog
- Implement form submission with a backend service

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [CSS Grid & Flexbox](https://css-tricks.com)
- [Web Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)

## 💡 Tips for Authenticity

- Keep project descriptions honest and detailed
- Include real challenges faced and solutions implemented
- Share genuine learning experiences
- Update your portfolio regularly with new projects
- Show your thought process in project descriptions
- Link to actual GitHub repositories
- Include meaningful commits in your git history

## 📄 License

This project is open source and available under the MIT License.

## ✉️ Questions?

If you have any questions about customizing your portfolio, refer to the component files or visit the React documentation.

---

**Happy Coding! 🚀**

Remember: Your portfolio is a reflection of your work and dedication. Make it authentic, keep it updated, and let it tell your unique story as a developer.
