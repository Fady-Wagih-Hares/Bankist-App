# Bankist Landing Page 🏦

A modern, minimalist banking landing page showcasing advanced DOM manipulation and JavaScript techniques. This project demonstrates practical implementations of the Intersection Observer API, event delegation, smooth scrolling, and various other modern web development patterns.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Key Concepts Demonstrated](#key-concepts-demonstrated)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [JavaScript Features](#javascript-features)
- [Learning Outcomes](#learning-outcomes)
- [Credits](#credits)

## 🎯 Overview

Bankist is a fictional minimalist bank landing page built as part of Jonas Schmedtmann's Complete JavaScript Course. The project focuses on advanced DOM manipulation techniques and modern JavaScript features to create an engaging user experience with smooth animations, lazy loading images, and interactive components.

**Tagline:** *When Banking meets Minimalist*

## ✨ Features

### Interactive Components

- **📱 Modal Window** - Account registration form with overlay
- **🖱️ Smooth Scrolling** - Both navigation links and CTA buttons
- **📑 Tabbed Component** - Interactive operations section (Transfers, Loans, Closing)
- **🎠 Testimonial Slider** - Customer reviews with keyboard navigation
- **🔍 Lazy Loading Images** - Optimized image loading for better performance
- **👁️ Reveal on Scroll** - Sections fade in as user scrolls
- **📌 Sticky Navigation** - Navigation bar fixed on scroll
- **🎨 Menu Fade Animation** - Navigation links fade on hover

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with custom properties
- **JavaScript (ES6+)** - Vanilla JavaScript with modern features
  - Arrow functions
  - Template literals
  - Destructuring
  - `forEach`, `map`, event listeners
  - Intersection Observer API
  - Advanced DOM manipulation

## 🧠 Key Concepts Demonstrated

### 1. **Intersection Observer API**
Used for:
- Sticky navigation implementation
- Lazy loading images
- Revealing sections on scroll

### 2. **Event Delegation**
Instead of attaching event listeners to each element, event listeners are attached to parent elements for better performance:
- Navigation menu clicks
- Tabbed component
- Slider dot navigation

### 3. **Smooth Scrolling**
Modern `scrollIntoView()` method implementation for seamless page navigation.

### 4. **Lazy Loading**
Images load only when they're about to enter the viewport, improving initial page load performance.

### 5. **DOM Traversing**
- Moving up: `closest()`
- Moving down: `querySelector()`, `querySelectorAll()`
- Moving sideways: `nextElementSibling`, `previousElementSibling`

### 6. **Advanced Event Handling**
- Event bubbling and capturing
- Event propagation
- `preventDefault()`
- Using `bind()` to pass arguments to event handlers

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code, Sublime Text, etc.)
- Basic understanding of HTML, CSS, and JavaScript

### Installation

1. **Clone or download** this repository to your local machine

2. **Navigate** to the project directory:
   ```bash
   cd 13-Advanced-DOM-Bankist/starter
   ```

3. **Open** `index.html` in your web browser:
   - Double-click the file, or
   - Right-click → Open with → Your Browser, or
   - Use a local development server (recommended):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js with http-server
     npx http-server
     ```

4. **Explore** the page and interact with all the features!

## 📁 Project Structure

```
starter/
│
├── index.html          # Main HTML file
├── style.css           # Stylesheet with custom properties
├── script.js           # All JavaScript functionality
│
├── img/                # Image assets
│   ├── logo.png
│   ├── icon.png
│   ├── hero.png
│   ├── digital.jpg
│   ├── grow.jpg
│   ├── card.jpg
│   ├── user-1.jpg
│   ├── user-2.jpg
│   ├── user-3.jpg
│   └── icons.svg
│
└── .prettierrc         # Code formatting configuration
```

## 💻 JavaScript Features

### Modal Window
```javascript
// Open/close modal on button click
// Close on overlay click or ESC key press
```

### Smooth Scrolling
```javascript
// Modern implementation using scrollIntoView()
section1.scrollIntoView({ behavior: 'smooth' });
```

### Sticky Navigation
```javascript
// Using Intersection Observer API
// Dynamically calculates navigation height
// Adds 'sticky' class when header is out of view
```

### Lazy Loading Images
```javascript
// Replaces low-res images with high-res versions
// Uses data-src attribute
// Removes blur filter after image loads
```

### Slider Component
- **Navigation:** Previous/Next buttons
- **Keyboard:** Arrow keys (← →)
- **Dots:** Click to jump to specific slide
- **Auto-cycles:** Optional infinite loop

### Tabbed Component
```javascript
// Event delegation on tab container
// Guard clause to ignore non-tab clicks
// Active state management
```

## 📚 Learning Outcomes

After studying this project, you'll understand:

1. ✅ How to use the **Intersection Observer API** for performance-optimized scroll effects
2. ✅ The benefits of **event delegation** over individual event listeners
3. ✅ How to implement **lazy loading** for images
4. ✅ Creating **smooth scrolling** experiences
5. ✅ Building interactive **tabbed components**
6. ✅ Implementing a complete **slider/carousel** from scratch
7. ✅ **DOM traversing** techniques (up, down, sideways)
8. ✅ Advanced **event handling** patterns
9. ✅ Working with **data attributes** (`data-*`)
10. ✅ Creating **fade animations** with event handlers

## 🎓 Course Information

This project is part of **Jonas Schmedtmann's Complete JavaScript Course**, specifically the **Advanced DOM Manipulation** section. The course teaches modern JavaScript from beginner to advanced levels.

### Related Topics Covered:
- 📖 Selecting, Creating, and Deleting Elements
- 📖 Styles, Attributes, and Classes
- 📖 Types of Events and Event Handlers
- 📖 Event Propagation: Bubbling and Capturing
- 📖 Event Delegation
- 📖 DOM Traversing
- 📖 Lifecycle DOM Events

## 👨‍💻 Credits

- **Created by:** [Jonas Schmedtmann](https://twitter.com/jonasschmedtman)
- **Course:** The Complete JavaScript Course 2024
- **License:** Use for learning or portfolio. Don't use to teach. Don't claim as your own product.

## 🌐 Live Demo

To see this project in action:
1. Open `index.html` in your browser
2. Scroll through the page to see reveal animations
3. Click on navigation links for smooth scrolling
4. Try the operations tabs
5. Navigate through the testimonial slider
6. Click "Open account" to see the modal

---

**Note:** This is a demo project for educational purposes. Bankist is not a real banking institution.

## 📝 Notes for Developers

- The code includes extensive comments explaining each feature
- Modern JavaScript features are used throughout
- The project prioritizes performance with techniques like:
  - Event delegation
  - Lazy loading
  - Intersection Observer API
  - Efficient DOM querying

Happy coding! 🚀
