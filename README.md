# 🎨 Elegant Profile Card Component

A modern, accessible, and responsive profile card component built with semantic HTML, CSS, and vanilla JavaScript. Features a beautiful purple and white theme with smooth animations and full keyboard accessibility.

![Profile Card Preview](https://img.shields.io/badge/Status-Production%20Ready-success)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Accessibility](https://img.shields.io/badge/Accessibility-WCAG%202.1-blue)

## ✨ Features

### 🎯 Core Functionality
- **Dynamic Profile Display** - Real-time user information presentation
- **Live Timestamp** - Updates every second showing milliseconds since epoch
- **Avatar Management** - Support for both URL input and file upload
- **Social Media Links** - Quick access to Twitter, GitHub, and LinkedIn profiles
- **Hobbies & Dislikes** - Organized lists with elegant presentation

### 🎨 Design Highlights
- **Elegant Purple Theme** - Modern gradient design with white accents
- **Fully Responsive** - Adapts seamlessly from mobile to desktop
- **Smooth Animations** - Hover effects, transitions, and micro-interactions
- **Glassmorphism Effects** - Transparent overlays with backdrop blur
- **Professional Shadows** - Purple-tinted shadow system for depth

### ♿ Accessibility Features
- **Semantic HTML** - Proper use of `<article>`, `<section>`, `<nav>`, etc.
- **ARIA Labels** - Screen reader friendly descriptions
- **Keyboard Navigation** - Full keyboard support for all interactive elements
- **Focus Indicators** - Clear visual feedback for focused elements
- **Alt Text** - Descriptive alternative text for images
- **WCAG 2.1 Compliant** - Meets accessibility standards

### 🧪 Test-Ready
- **Complete data-testid Coverage** - Every element has unique test identifiers
- **Stable Test Selectors** - Consistent naming convention for automation
- **Easy Integration** - Works with Playwright, Cypress, Jest, etc.

## 📋 Table of Contents

- [Demo](#-demo)
- [Installation](#-installation)
- [Usage](#-usage)
- [File Structure](#-file-structure)
- [Testing](#-testing)
- [Customization](#-customization)
- [Browser Support](#-browser-support)
- [Contributing](#-contributing)
- [License](#-license)

## 🚀 Demo

[Live Demo](https://card-ten-roan.vercel.app/)

## 📦 Installation

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Basic knowledge of HTML/CSS/JavaScript
- (Optional) A local web server for development

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/Stephanie-ib/card.git
   cd card
   ```

2. **Open the project**
   ```bash
   # Option 1: Open directly in browser
   open index.html
   
   # Option 2: Use a local server (recommended)
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js (with http-server)
   npx http-server
   
   # Using VS Code Live Server
   # Right-click index.html → "Open with Live Server"
   ```

3. **View in browser**
   Navigate to `http://localhost:8000` (or the port shown by your server)

## 💻 Usage

### Basic Implementation

The component works out of the box. Simply open `index.html` in a web browser.

### Avatar Management

**Upload from URL:**
1. Paste an image URL into the input field
2. Click "Set URL" button
3. Avatar updates instantly

**Upload from File:**
1. Click "📷 Upload Avatar" button
2. Select an image from your device
3. Avatar preview updates automatically

### Customization

#### Update Profile Information

Edit the HTML in `index.html`:

```html
<!-- Change user name -->
<h2 class="user-name" data-testid="test-user-name">Your Name</h2>

<!-- Update biography -->
<p class="bio-text" data-testid="test-user-bio">
  Your custom biography text here...
</p>

<!-- Modify social links -->
<a href="https://twitter.com/yourusername" ...>Twitter</a>
```

#### Customize Colors

Modify CSS variables in the `styles.css` file:

```css
:root {
  --purple-primary: #7c3aed;  /* Change primary color */
  --purple-dark: #5b21b6;     /* Change dark variant */
  --purple-light: #a78bfa;    /* Change light variant */
}
```

#### Add More Social Links

```html
<li class="social-link">
  <a 
    href="https://x.com/StephanieI62699"
    target="_blank" 
    rel="noopener noreferrer"
    data-testid="test-user-social-twitter"
  >
    <span aria-hidden="true">🔗</span>
    <span>Me on X.com</span>
  </a>
</li>
```

## 📁 File Structure

```
card/
│
├── index.html          # Main HTML structure
├── style.css           # Styling 
├── script.js           # JavaScript functionality 
├── README.md           # This file
│
└── images/             #  Additional resources
    └── profile.png
```

## 🧪 Testing

### Available Test Identifiers

All elements include `data-testid` attributes for automated testing:

| Element | data-testid | Type |
|---------|-------------|------|
| Profile Card Container | `test-profile-card` | Article |
| User Name | `test-user-name` | Heading |
| Biography | `test-user-bio` | Paragraph |
| Timestamp | `test-user-time` | Time |
| Avatar Image | `test-user-avatar` | Image |
| Avatar Caption | `test-avatar-caption` | Figcaption |
| Avatar URL Input | `test-avatar-url-input` | Input |
| Set Avatar Button | `test-avatar-set-button` | Button |
| Upload Label | `test-avatar-upload-label` | Label |
| File Input | `test-avatar-file-input` | Input |
| Social Links Container | `test-user-social-links` | List |
| Twitter Link | `test-user-social-twitter` | Link |
| GitHub Link | `test-user-social-github` | Link |
| LinkedIn Link | `test-user-social-linkedin` | Link |
| Hobbies List | `test-user-hobbies` | List |
| Dislikes List | `test-user-dislikes` | List |

### Example Tests

**Playwright Example:**
```javascript
test('profile card displays user information', async ({ page }) => {
  await page.goto('http://localhost:8000');
  
  // Check if profile card exists
  const card = await page.locator('[data-testid="test-profile-card"]');
  await expect(card).toBeVisible();
  
  // Verify user name
  const name = await page.locator('[data-testid="test-user-name"]');
  await expect(name).toHaveText('Stephanie Ibrahim');
  
  // Verify timestamp is a number
  const timestamp = await page.locator('[data-testid="test-user-time"]');
  const timeValue = await timestamp.textContent();
  expect(parseInt(timeValue)).toBeGreaterThan(0);
});
```

**Cypress Example:**
```javascript
describe('Profile Card Component', () => {
  beforeEach(() => {
    cy.visit('http://localhost:8000');
  });

  it('displays the user name', () => {
    cy.get('[data-testid="test-user-name"]')
      .should('be.visible')
      .and('contain', 'Stephanie Ibrahim');
  });

  it('updates avatar from URL', () => {
    const imageUrl = 'https://example.com/avatar.jpg';
    
    cy.get('[data-testid="test-avatar-url-input"]').type(imageUrl);
    cy.get('[data-testid="test-avatar-set-button"]').click();
    cy.get('[data-testid="test-user-avatar"]')
      .should('have.attr', 'src', imageUrl);
  });
});
```

### Manual Testing Checklist

- [ ] Profile card displays correctly on desktop
- [ ] Profile card displays correctly on mobile
- [ ] Avatar changes when URL is entered
- [ ] Avatar changes when file is uploaded
- [ ] Timestamp updates every second
- [ ] All social links open in new tabs
- [ ] Hover effects work on interactive elements
- [ ] Keyboard navigation works (Tab, Enter, Space)
- [ ] Focus indicators are visible
- [ ] Screen reader announces content correctly

## 🎨 Customization

### Color Themes

Create your own color theme by modifying CSS variables:

**Blue Theme:**
```css
:root {
  --purple-primary: #3b82f6;
  --purple-dark: #1e40af;
  --purple-light: #93c5fd;
  --purple-ultra-light: #dbeafe;
  --purple-pale: #eff6ff;
}
```

**Green Theme:**
```css
:root {
  --purple-primary: #10b981;
  --purple-dark: #047857;
  --purple-light: #6ee7b7;
  --purple-ultra-light: #d1fae5;
  --purple-pale: #ecfdf5;
}
```

### Layout Modifications

**Change Avatar Size:**
```css
img.avatar {
  width: 200px;  /* Increase size */
  height: 200px;
}
```

**Adjust Card Width:**
```css
.profile-card {
  max-width: 1200px;  /* Wider card */
}
```

## 🌐 Browser Support

| Browser | Minimum Version | Support Status |
|---------|----------------|----------------|
| Chrome | 90+ | ✅ Full Support |
| Firefox | 88+ | ✅ Full Support |
| Safari | 14+ | ✅ Full Support |
| Edge | 90+ | ✅ Full Support |
| Opera | 76+ | ✅ Full Support |

### Features Used
- CSS Grid & Flexbox
- CSS Custom Properties (Variables)
- ES6+ JavaScript
- Modern CSS (backdrop-filter, gradients)

## 📱 Responsive Breakpoints

| Breakpoint | Screen Size | Layout |
|------------|-------------|--------|
| Mobile | < 768px | Stacked, single column |
| Tablet | 768px - 1024px | Two-column lists |
| Desktop | > 1024px | Full layout with spacing |

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m "Add amazing feature"
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Contribution Guidelines
- Follow existing code style and formatting
- Maintain accessibility standards
- Keep data-testid attributes intact
- Test on multiple browsers
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2025 Stephanie Ibrahim

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 👤 Author

**Stephanie Ibrahim**
- Twitter: [@StephanieI62699](https://x.com/StephanieI62699)
- GitHub: [@Stephanie-ib](https://github.com/Stephanie-ib)
- LinkedIn: [Stephanie Ibrahim](https://www.linkedin.com/in/stephanie-ibrahim-715a4b292/)

## 🙏 Acknowledgments

- Design inspiration from modern UI/UX trends
- Accessibility guidelines from W3C WAI
- Color palette inspired by Tailwind CSS
- Icons: Unicode emoji characters

## 📚 Resources

- [MDN Web Docs - HTML Semantics](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- [MDN Web Docs - Accessible Images](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Images)

## 🐛 Known Issues

None at this time. Please report any issues in the GitHub Issues section.

## 🗺️ Roadmap

- [ ] Add dark mode toggle
- [ ] Implement profile editing mode
- [ ] Add more social platform options
- [ ] Create React/Vue versions
- [ ] Add animation preferences (reduce motion)
- [ ] Implement data persistence (localStorage alternative for artifacts)
- [ ] Add export profile as image feature
- [ ] Create theme customizer tool

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/Stephanie-ib/card/issues) page
2. Open a new issue with a detailed description
3. Reach out on social media (links above)

---

<div align="center">

**Made with 💜 by Stephanie Ibrahim**

⭐ Star this repo if you find it helpful!

</div>