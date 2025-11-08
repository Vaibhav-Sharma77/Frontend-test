Code Flow & Approach

1️. Manual Layout Planning

I started by sketching a rough wireframe and manually defined the layout spacing and alignment. Instead of using pre-made UI kits, I built each component’s structure step by step using div blocks, flexbox, and Tailwind utilities.

2️. Component-Based Architecture

Each major section (Navigation, HeroSection, ContactForm, Footer) was converted into its own reusable component. This allowed me to:

Maintain clear separation of concerns.

Apply independent styling and conditional rendering easily.

3. Precise Positioning

All elements (like the VFilms text and footer vector) were aligned using absolute positioning and flex utilities. I manually tested each position across different screen sizes to ensure pixel-perfect alignment.

Example:

.footer-vector {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 220px;
  opacity: 0.9;
}

4️. Styling & Responsiveness

I used a hybrid approach — combining custom CSS (in index.css) for global rules and Tailwind utility classes for rapid component styling.
This gave me the flexibility of manual control and the scalability of utility-first design.

5️. Iterative Improvement

I made multiple visual refinements:

Re-aligned VFilms text to match the original design position precisely.

Adjusted hero background and vector layering manually.

Tuned paddings, margins, and shadows through manual inspection in browser dev tools.

Ensured consistent spacing across all screen sizes.

Technical Stack

Tech	Purpose
React.js (Vite)	Component-based architecture
Tailwind CSS	Responsive styling and utilities
Custom CSS	Fine-grained layout control
Framer Motion (optional)	Smooth animations and transitions
Assets Optimization	Lightweight images for faster load times

Key Features

Responsive and modern UI
Hero section with central brand identity
Left-aligned footer vector in contact section
Smooth scroll transitions
Reusable and scalable component structure
Fully manual layout adjustments for pixel-perfect design
