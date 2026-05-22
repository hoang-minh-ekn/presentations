# Blockstudio presentation tool
- Build presentation tool is using HTML, tailwind and JavaScript.

## Tech stacks
- HTML for structure and content.
- Tailwind v4 CSS for styling and layout.
- Motion JS for interactivity and animation.
- Jquery for DOM manipulation and event handling.
- Vite for development and build tool.
- NPM for package management.
- Font Awesome for icons.

## Structure

- `index.html`: List all presentations and link to each presentation page.
- `src/presentations/`:
  - `presentation-title.html`: Each presentation is a single HTML file that contains all the slides and content for that presentation.
- `assets/`: Contains all static assets such as images, fonts, and icons.
- `styles/`: Contains all CSS files, including design tokens and utility classes.
- `scripts/`: Contains all JavaScript files, including animation classes and presentation logic.

## Development
- Use Vite for development server and build tool.
- npm run dev for development server with host reload tailwind and html content.
- npm run build for production build.

## Deployment
- ./dist folder for production build.
- Surge for hosting the presentation tool.
- Auto deploy using GitHub Actions when pushing to the main branch.

## Specification
- Sharing is a html page, each slide is a section element, and the presentation is a collection of sections.
- Each presentation is a single HTML file.
- Presentation as slides and animation timeline.
- Using Jquery for DOM manipulation and event handling.
- Using Tailwind CSS for styling and layout.
- Using Motion JS for interactivity and animation.

## HTML structure
- HTML structure levels: 
  1. Root: The main container of the component, which wraps all other elements. It should have a unique class name that represents the component.
  2. Layout: The elements that define the layout of the component, such as rows, columns, sections, etc. They should have class names that indicate their role in the layout.
  3. Element: The individual elements that make up the component, such as buttons, images, text, etc. They should have class names that indicate their type and purpose.

  Example: Cart block.
  ```
    |-- cart (Root)
        |-- cart-header (Layout)
        |   |-- cart-title (Element)
        |   |-- cart-description (Element)
        |-- cart-body (Layout container)      
        |   |-- cart-item (Element)
        |   |-- cart-total (Element)
        |-- cart-footer (Layout)
        |   |-- cart-checkout-button (Element)
    ```
  4. Flex and Grid layout: Use Flex or Grid layout based on the design. For example, if it's a vertical or horizontal layout, you can suggest using Flex. If it's a Bento layout, you can suggest using Grid with `grid-template-columns` and `grid-template-rows` or `grid-template-areas`.


## Tailwind v4 CSS
- Build design tokens and utility classes for consistent styling. Read `./AI/design-token.md` for details on design tokens and CSS variables.

- RULES:
1. Avoid using position absolute for layout
2. Avoid using inline styles
3. Avoid using the `!important` rule in your CSS:
4. Avoid using hardcoded values for styles:
5. Avoid using dynamic tailwind classes via variables:

- ❌ `class="text-{{ color }}"` (This can lead to issues with Tailwind's JIT compiler and may not work as expected.)
- ✅ `class="text-color-accent"` (Use predefined classes that correspond to your design tokens.)

6. Avoid using variables css variables in Tailwind classes:
- ❌ `class="text-[var(--color-brand)]"` (This can lead to issues with Tailwind's JIT compiler and may not work as expected.)
- ✅ `class="text-color-brand"` (Use predefined classes that correspond to your design tokens.)

## Animations
- Use Motion JS and animation class to build reusable animation patterns for slide transitions and element animations.
- When i trigger scroll down or click next, the current slide will animate out and the next slide will animate in
- Write animation classes guidelines in `./AI/animation-class.md` for details on how to create and use animation classes:
  - Use `animate-` prefix for animation classes.
  - Use descriptive names for animation classes, such as `animate-fade-in`, `animate-slide-up`,