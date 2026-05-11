# Modern Portfolio Website

A stunning, fully responsive personal portfolio website built with React, Vite, and Tailwind CSS. Features smooth animations, glassmorphism effects, and a modern dark theme design.

## ✨ Features

- 🎨 **Modern Design** - Dark theme with glassmorphism and gradient effects
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ⚡ **Blazing Fast** - Built with Vite for optimal performance
- 🎭 **Smooth Animations** - Framer Motion powered interactions
- 🎯 **SEO Friendly** - Semantic HTML and meta tags
- 📧 **Contact Form** - Functional contact with mailto integration
- 🌐 **Social Links** - Integrated social media profiles
- 📊 **Scroll Progress** - Visual scroll indicator
- 🎪 **Interactive Elements** - Hover effects and micro-interactions

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Scroll**: React Scroll
- **Text Animation**: React Type Animation
- **Intersection Observer**: React Intersection Observer

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/portfolio-website.git
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🚀 Usage

### Development

```bash
# Start development server
npm run dev

# Run linting
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

### Customization

#### Personal Information

Edit `src/data/portfolioData.js` to update:

- Personal details (name, title, email, etc.)
- Social media links
- Skills and categories
- Projects and experience
- Education background

#### Styling

- **Tailwind Config**: Modify `tailwind.config.js` for theme customization
- **Custom CSS**: Add styles in `src/index.css`
- **Component Styles**: Each component uses Tailwind utility classes

#### Sections

The portfolio is organized into sections:

- `Hero` - Landing section with animated text
- `About` - Personal introduction and highlights
- `Skills` - Categorized skills with progress bars
- `Projects` - Project showcase with cards
- `Experience` - Work and education timeline
- `Contact` - Contact form and information

## 📁 Project Structure

```
portfolio-website/
├── public/
│   ├── vite.svg
│   └── assets/          # Static assets (images, etc.)
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   └── ScrollProgress.jsx
│   ├── sections/        # Page sections
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   └── Contact.jsx
│   ├── hooks/           # Custom React hooks
│   │   ├── useScrollProgress.js
│   │   ├── useActiveSection.js
│   │   └── useRevealAnimation.js
│   ├── data/            # Portfolio data
│   │   └── portfolioData.js
│   ├── App.jsx          # Main App component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## 🎨 Design Features

### Glassmorphism Effects

- Glass-morphic cards with backdrop blur
- Translucent navigation bar
- Frosted glass effect on hover

### Animations

- Fade-in animations on scroll
- Typing animation for hero text
- Smooth page transitions
- Hover micro-interactions
- Floating background elements

### Color Scheme

- **Primary**: Blue gradient (#0ea5e9 to #0284c7)
- **Background**: Dark slate (#0f172a to #1e293b)
- **Accent**: Purple and cyan highlights
- **Text**: High contrast for readability

## 📱 Responsive Design

- **Mobile**: 320px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up
- **Large Desktop**: 1280px and up

## 🔧 Customization Guide

### Adding New Projects

1. Edit `src/data/portfolioData.js`
2. Add to the `projects` array:

```javascript
{
  id: 7,
  title: "Your Project",
  description: "Project description",
  image: "/assets/project7.jpg",
  techStack: ["React", "Node.js", "MongoDB"],
  githubUrl: "https://github.com/yourusername/project",
  liveUrl: "https://project-demo.vercel.app",
  featured: true
}
```

### Adding New Skills

1. Edit `src/data/portfolioData.js`
2. Add to the appropriate category in `skillsCategories`:

```javascript
frontend: {
  title: "Frontend",
  icon: "Code",
  skills: [
    { name: "Your Skill", level: 85, color: "bg-blue-500" }
  ]
}
```

### Updating Social Links

Edit the `socialLinks` array in `src/data/portfolioData.js`:

```javascript
{ name: "Platform", icon: "IconName", url: "https://platform.com/username", color: "hover:text-color" }
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push

### Netlify

1. Run `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure build settings

### GitHub Pages

1. Install `gh-pages`: `npm install --save-dev gh-pages`
2. Add to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run `npm run deploy`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Framer Motion](https://www.framer.com/motion/) for animations
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Lucide Icons](https://lucide.dev/) for beautiful icons
- [Vite](https://vitejs.dev/) for fast development

## 📞 Contact

Feel free to reach out if you have any questions or suggestions:

- Email: mayank.garg@example.com
- GitHub: https://github.com/mayankgarg
- LinkedIn: https://linkedin.com/in/mayankgarg

---

⭐ **Star this repository if it helped you build your portfolio!**
