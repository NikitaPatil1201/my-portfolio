# Professional Portfolio Website

A modern, responsive portfolio website inspired by clean, minimalist design with dark theme support and smooth animations.

## 🚀 Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **Dark/Light/Purple Themes**: Three beautiful color schemes
- **Fully Responsive**: Works perfectly on mobile, tablet, and desktop
- **Interactive Elements**: Smooth scroll, hover effects, animated skills
- **Project Gallery**: Beautiful project cards with filtering capability
- **Contact Form**: Functional contact form with validation
- **SEO Optimized**: Meta tags and semantic HTML structure
- **Fast Loading**: Optimized for performance

## 📁 Project Structure

```
Portfolio/
├── portfolio.html          # Main HTML file
├── styles.css              # Complete styling with themes
├── portfolio-script.js     # Interactive functionality
├── resume.pdf              # Your resume file (add your own)
├── PORTFOLIO-README.md     # This documentation
└── assets/                 # Images and media (create as needed)
    ├── profile-photo.jpg   # Your professional photo
    ├── project-images/     # Project screenshots
    └── icons/              # Custom icons
```

## 🛠️ Tech Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS with custom properties
- **Vanilla JavaScript**: No dependencies, pure JS
- **Google Fonts**: Inter font family

## 🎨 Customization Guide

### 1. Personal Information

Edit `portfolio.html` and update:

```html
<!-- Update your name and title -->
<h1 class="hero-title">Hi, I'm Your Name</h1>
<h2 class="hero-subtitle">Your Professional Title</h2>

<!-- Update contact information -->
<a href="mailto:your.email@example.com">your.email@example.com</a>
<a href="https://linkedin.com/in/yourprofile">Your LinkedIn</a>
<a href="https://github.com/yourusername">Your GitHub</a>
```

### 2. About Section

Update the about text and highlights:

```html
<div class="about-text">
    <p>Your personal description...</p>
    <div class="about-highlights">
        <div class="highlight-item">
            <h3>Your Years</h3>
            <p>Your Experience</p>
        </div>
        <!-- Add more highlights -->
    </div>
</div>
```

### 3. Skills Section

In `portfolio-script.js`, update the skills data:

```javascript
// Update skill categories and progress
const skills = {
    Frontend: [
        { name: 'React', level: 90 },
        { name: 'TypeScript', level: 85 },
        // Add your skills
    ],
    Backend: [
        { name: 'Node.js', level: 88 },
        // Add your skills
    ]
};
```

### 4. Projects

In `portfolio-script.js`, update the projects array:

```javascript
const projects = [
    {
        id: 1,
        title: "Your Project Name",
        description: "Project description...",
        image: "path/to/your/image.jpg",
        tags: ["React", "Node.js", "MongoDB"],
        github: "https://github.com/yourusername/project",
        demo: "https://project-demo.com"
    },
    // Add more projects
];
```

### 5. Color Themes

Modify CSS variables in `styles.css`:

```css
:root {
    --accent: #2563eb;        /* Change accent color */
    --accent-hover: #1d4ed8;  /* Change hover color */
    /* Add more custom colors */
}
```

### 6. Add Your Images

1. Replace placeholder images with your own
2. Add profile photo: `assets/profile-photo.jpg`
3. Add project images: `assets/project-images/`
4. Update image paths in the HTML and JavaScript

## 🚀 Local Setup

1. **Clone or download the files**
2. **Open in browser**: Double-click `portfolio.html`
3. **Or use local server**:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (if you have http-server)
   npx http-server
   
   # PHP
   php -S localhost:8000
   ```
4. **Visit**: `http://localhost:8000/portfolio.html`

## 🌐 Deployment Guide

### Netlify (Recommended)

1. **Create account**: [netlify.com](https://netlify.com)
2. **Drag and drop**: Upload the entire folder
3. **Custom domain**: Optional - add your custom domain
4. **Done**: Your site is live!

### Vercel

1. **Create account**: [vercel.com](https://vercel.com)
2. **Import project**: Connect GitHub or upload files
3. **Configure**: Set build settings (not needed for static)
4. **Deploy**: Automatic deployment

### GitHub Pages

1. **Create repository**: Create a new GitHub repo
2. **Upload files**: Push all files to repository
3. **Enable Pages**: Settings → Pages → Source: Deploy from branch
4. **Choose branch**: Select main branch and root folder
5. **Publish**: Your site is live at `username.github.io/repo-name`

### Other Static Hosting

- **Firebase Hosting**
- **Surge.sh**
- **GitHub Pages**
- **Any web server**

## 📱 Mobile Optimization

The portfolio is fully responsive and includes:

- Mobile-first design approach
- Touch-friendly navigation
- Optimized images for mobile
- Hamburger menu for small screens
- Responsive typography

## 🎯 SEO Optimization

Built-in SEO features:

- Semantic HTML5 structure
- Meta tags for description
- Proper heading hierarchy
- Image alt attributes
- Fast loading performance
- Mobile-friendly design

## 🔧 Advanced Customizations

### Add New Sections

1. Create section in HTML:
```html
<section id="new-section" class="section">
    <div class="container">
        <h2 class="section-title">Section Title</h2>
        <!-- Your content -->
    </div>
</section>
```

2. Add to navigation:
```html
<li><a href="#new-section" class="nav-link">New Section</a></li>
```

### Custom Animations

Add to `styles.css`:
```css
@keyframes customAnimation {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}

.custom-element {
    animation: customAnimation 0.6s ease;
}
```

### Add New Themes

In `styles.css`, add new theme variables:
```css
[data-theme="custom"] {
    --bg-primary: #your-color;
    --bg-secondary: #your-color;
    --accent: #your-accent;
    /* Add more colors */
}
```

## 🐛 Troubleshooting

### Images Not Loading
- Check file paths
- Ensure images are in correct folder
- Use relative paths

### Navigation Not Working
- Check section IDs match navigation links
- Ensure JavaScript is loaded
- Check browser console for errors

### Mobile Menu Issues
- Check hamburger menu CSS
- Ensure JavaScript event listeners are working
- Test on actual mobile devices

### Form Not Submitting
- Check form validation
- Ensure JavaScript is enabled
- Test form submission logic

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Support

If you need help:

1. Check this documentation
2. Review the code comments
3. Test in different browsers
4. Check browser console for errors

## 🔄 Updates

To keep your portfolio updated:

1. Add new projects regularly
2. Update skills and experience
3. Refresh content and descriptions
4. Test all links and forms
5. Update resume file

---

**Ready to launch your professional portfolio! 🚀**
