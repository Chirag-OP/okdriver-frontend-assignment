# 🚗 OKDriver – Onboarding UI (Task 1)

This project implements a responsive onboarding flow that demonstrates how users can join the OKDriver platform. It focuses on clean UI, smooth transitions, and intuitive step-based navigation.

---

## ✨ Features

- 🔄 Scroll-based step navigation (desktop)
- 📱 Fully responsive design (mobile + desktop)
- 🎯 Step-by-step onboarding flow
- 🎬 Smooth animations (fade, scale, translate)
- 📊 Progress bar for mobile view
- 🧩 Component-based architecture

---

## 🖥️ UI Behavior

### Desktop
- Left side: Step list (Select Role → Login → Verification)
- Right side: Corresponding mobile UI screens
- Scroll to navigate between steps
- Active step is highlighted

### Mobile
- Progress bar at the top
- One step displayed at a time
- Centered layout for better readability
- Smooth transitions between steps

---

## 🧠 Implementation Details

- `step` state controls the active step
- `onWheel` event used for scroll-based navigation
- Scroll throttling implemented using `useRef`
- Direction-aware animations (up/down transitions)
- Conditional rendering for mobile vs desktop layouts
- Tailwind CSS used for styling and responsiveness

---

## 🛠️ Tech Stack

- React (Vite)
- Tailwind CSS
- JavaScript (ES6+)

---

## 🚀 How to Run

```bash
# Clone the repository
git clone <your-repo-link>

# Navigate to project folder
cd okdriver-onboarding-ui

# Install dependencies
npm install

# Start development server
npm run dev