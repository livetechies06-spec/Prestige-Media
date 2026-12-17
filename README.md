# Prestige Media — Luxury Business Website

A premium, luxury aesthetic business website built with HTML, CSS, and JavaScript featuring a sophisticated color palette of beige, burnt orange, and black.

## 🎨 Design Features

- **Luxury Color Palette:**
  - Deep Black (#0A0A0A)
  - Burnt Orange (#C97B2E)
  - Soft Orange (#E8956D)
  - Warm Beige (#F5ECD7)
  - Light Beige (#FAF6EE)

- **Typography:**
  - Cormorant Garamond (Display/Serif)
  - Montserrat (Body/UI)

- **Key Features:**
  - Smooth scroll animations
  - Responsive design (mobile, tablet, desktop)
  - Interactive FAQ accordion
  - Parallax effects
  - Hover animations on cards
  - Counter animations for stats
  - Mobile hamburger menu
  - Contact form with validation
  - Gradient placeholders for work showcase

## 📂 Project Structure

```
business website/
├── index.html          # Main HTML file
├── style.css           # All styles with luxury aesthetics
├── script.js           # Interactive JavaScript features
└── README.md          # This file
```

## 🚀 Getting Started

1. **Open the website:**
   - Simply open `index.html` in your web browser
   - For development, use a local server (e.g., Live Server in VS Code)

2. **Customize content:**
   - Edit `index.html` to change text, company name, and services
   - Modify `style.css` for color adjustments or layout changes
   - Update `script.js` for additional interactivity

## 📱 Sections Included

1. **Hero Section** - Eye-catching intro with animated cards and CTAs
2. **Stats Strip** - Key metrics display
3. **Brands Marquee** - Animated client logo strip
4. **Services** - Three service cards (Websites, eCommerce, Marketing)
5. **Process** - Four-step workflow explanation
6. **Work Portfolio** - Project showcase with gradient placeholders
7. **Reviews** - Client testimonials grid
8. **FAQ** - Accordion-style frequently asked questions
9. **Contact Form** - Multi-field contact form
10. **Footer** - Navigation links and company info

## 🎯 Customization Guide

### Change Colors
Edit the CSS variables in `style.css`:
```css
:root {
  --black: #0A0A0A;
  --orange: #C97B2E;
  --beige: #F5ECD7;
  /* etc. */
}
```

### Add Real Images
Replace the gradient placeholders in work cards:
```css
.work-card__img--1 {
  background: url('path-to-your-image.jpg');
  background-size: cover;
  background-position: center;
}
```

### Connect the Form
Update the form submission in `script.js`:
```javascript
fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
})
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

Free to use for personal and commercial projects.

## 💡 Tips

- Replace "PRESTIGE MEDIA" with your company name throughout
- Update the GSTIN and location information in the footer
- Add real brand logos in the brands section
- Replace gradient placeholders with actual project images
- Configure a backend API for the contact form
- Add Google Analytics or tracking code as needed

---

**Built with attention to luxury aesthetics and modern web standards.**
