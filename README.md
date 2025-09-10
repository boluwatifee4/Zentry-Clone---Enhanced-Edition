# Zentry Clone - Enhanced Edition 🎮

This project began as a high-fidelity clone of the **Zentry Gaming website** and has been significantly enhanced with advanced animations and interactivity. While the core structure is based on the original design, this version introduces a layer of sophisticated, custom-built user experience features powered by **GSAP (GreenSock Animation Platform)**.

> ⚡ A dynamic, immersive, and mobile-responsive web experience, evolving the original clone with cutting-edge animations and micro-interactions.

---

## ✨ Features

### Core Features (from the original clone)

- **High-Fidelity UI**: A faithful reproduction of the Zentry website design.
- **Component-Based Architecture**: Built with **React** for a modular and maintainable codebase.
- **Modern Tech Stack**: Utilizes **TypeScript**, **Vite**, and **Tailwind CSS** for a robust and efficient development process.
- **Responsive Design**: Ensures a seamless experience across desktop and mobile devices.

### Enhanced Features & Custom Additions

This is where our work shines. The following features were custom-built to elevate the user experience beyond the original clone:

- **Advanced Cursor Follower**: A dynamic cursor that brings the page to life.
  - **Velocity-Based Deformation**: Stretches and rotates based on movement speed.
  - **Magnetic Attraction**: Snaps to and morphs around interactive elements.
  - **Trail Effect**: Leaves a stylish trail for fluid motion.
- **Interactive Text Animations**:
  - **`SplitTextAnimation` Component**: A reusable component for character-level text effects (e.g., slide-in, fade-in, wave).
  - **Dynamic Hover Effects**: Engaging hover animations on titles like "REDEFINE" and "GAMING" that trigger glitch effects and character floats.
- **Seamless Scroll-Triggered Animations**:
  - **Smoothed Transitions**: Fixed the "snapping" issue on scroll-triggered animations in the **Hero** and **About** sections for a more polished, cinematic feel.
  - **Pinned Elements**: Implemented smooth pinning to keep elements in view during complex animations.
- **Dynamic Video Hero**: An interactive hero section where users can click to transition between different background videos.
- **Magnetic Buttons**: Buttons that attract the cursor, providing satisfying tactile feedback.

## 🚀 Tech Stack

- **React**: For building a component-based UI.
- **TypeScript**: For type safety and improved developer experience.
- **Vite**: A blazing-fast build tool and development server.
- **Tailwind CSS**: A utility-first CSS framework for rapid styling.
- **GSAP**: The core animation library for all custom interactive effects and scroll-triggered animations.

## 🛠️ Custom Components

The following components were built from scratch to support the enhanced features:

- `CursorFollower.tsx`: Implements the custom cursor and all its interactive behaviors.
- `SplitTextAnimation.tsx`: A reusable component to apply complex animations to text.
- `MagneticButton.tsx`: A wrapper that adds magnetic properties to any child element.
- `AnimatedTitle.tsx`: A component for creating animated, bold titles.

## 🏁 Getting Started

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd zentry-clone-master
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Start the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:5173`.

---
