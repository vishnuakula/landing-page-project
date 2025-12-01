# Acme Inc. - Production-Ready Landing Page

This project is a complete, production-ready landing page built with vanilla HTML, CSS, and JavaScript. It is designed to be responsive, accessible, and easily customizable.

---

## Assignment Checklist

- [x] **Project Structure**: `index.html`, `css/styles.css`, `js/main.js`, `assets/`, `README.md`.
- [x] **Semantic HTML5**: Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- [x] **Header**: Logo, navigation with dropdowns, and mobile hamburger toggle.
- [x] **Keyboard Navigable**: All interactive elements are focusable and usable with a keyboard.
- [x] **ARIA Attributes**: `aria-haspopup`, `aria-expanded`, `aria-controls` used for accessibility.
- [x] **Hero Section**: Large heading, description, and a prominent CTA button.
- [x] **Features Section**: Three feature cards with icons, headings, and descriptions.
- [x] **Footer**: Copyright line and links for legal pages.
- [x] **Responsive Design**: Adapts to mobile (≤600px), tablet (601px–900px), and desktop (≥901px).
- [x] **Modern CSS**: Uses Flexbox/Grid, CSS variables, and a clean, modern design.
- [x] **Dropdown Behavior**:
    - **Desktop**: Opens on hover and focus.
    - **Mobile**: Opens on click/tap.
- [x] **Minimal JavaScript**: Handles mobile menu and dropdown toggles.
- [x] **Accessibility**: `alt` text for images, logical heading order, visible focus states.
- [x] **Performance**: Lightweight, vanilla code with deferred JS loading.
- [x] **Enhancements**: Subtle entrance animations that respect `prefers-reduced-motion`.
- [x] **Clear README**: Includes setup instructions, feature list, and customization guide.

---

## How to Run the Project

No complex build tools are needed. You can run this project using any static server. The recommended way is with the **Live Server** extension in Visual Studio Code.

1.  **Install VS Code**: If you don't have it, [download it here](https://code.visualstudio.com/).
2.  **Install Live Server**: Open VS Code, go to the Extensions view (`Ctrl+Shift+X`), and search for `Live Server` by Ritwick Dey. Click **Install**.
3.  **Open the Project**: Open the `landing-page-project` folder in VS Code.
4.  **Start the Server**: Right-click on the `index.html` file in the Explorer panel and select **"Open with Live Server"**. Your default browser will open with the landing page.

---

## Project Summary

This project delivers a polished and professional landing page that serves as a strong foundation for any business or product website.

### Key Features Implemented:

*   **Fully Responsive Layout**: The design seamlessly adjusts from large desktop screens down to mobile devices, ensuring a great user experience everywhere.
*   **Accessible Dropdown Navigation**: The navigation is fully accessible via keyboard and screen readers. It uses hover on desktop and click-on-tap on mobile for intuitive interaction.
*   **Modern & Clean UI**: A modern color palette, readable typography from Google Fonts, and consistent spacing create a visually appealing interface.
*   **Interactive Elements**: Smooth transitions and hover/focus states on links, buttons, and cards provide satisfying user feedback.
*   **Subtle Animations**: Gentle fade-in and slide-up animations on page scroll add a dynamic feel without being distracting. These are disabled if the user has `prefers-reduced-motion` enabled.
*   **Well-Commented Code**: The HTML, CSS, and JavaScript files are thoroughly commented to explain the structure, styles, and logic, making it easy to understand and modify.

---

## How to Customize

The project is built to be easily customized.

*   **Colors & Fonts**: Open `css/styles.css` and modify the CSS variables in the `:root` block to change the color scheme, fonts, and spacing across the entire site.
*   **Content**: Edit the `index.html` file to change the text in the hero section, feature cards, and footer.
*   **Logo & Images**: Replace the placeholder files in the `assets/` directory with your own images.
    *   `assets/logo.png` (Recommended size: 150x40px)
    *   `assets/hero.jpg` (Recommended size: 1920x1080px)
    *   `assets/icon-*.svg` (Recommended size: 64x64px)
*   **Adding Sections**: To add a new section (e.g., a contact form), create a new `<section>` tag in `index.html` within the `<main>` element. Add corresponding styles in `css/styles.css`.

---

## CHANGELOG

**v1.0.0 (Initial Release)**

*   Initialized project with HTML, CSS, and JS files.
*   Created a semantic HTML structure for the header, hero, features, and footer.
*   Implemented a fully responsive and accessible navigation bar with dropdown menus.
*   Developed a modern, variable-based CSS architecture with responsive breakpoints.
*   Added JavaScript for mobile menu toggling and accessible dropdown functionality.
*   Included subtle scroll-based animations for a polished user experience.
*   Wrote comprehensive documentation in this `README.md` file.

