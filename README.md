# Theme Switcher UI

A light/dark theme switcher onboarding screen built with React and Tailwind CSS. Toggling between "Light" and "Dark" updates the background, text color, and icon (sun/moon) in real time.

## Features

- Light/dark toggle with animated active-state pill
- Background, text, and icon respond to the selected theme
- Built with Tailwind CSS utility classes

## Tech Stack

- React
- Tailwind CSS
- Vite

## Getting Started

```bash
# clone the repo
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>

# install dependencies
npm install

# run the dev server
npm run dev
```

## Project Structure

```
src/
├── assets/
│   ├── sun_transparent.png
│   └── moon_transparent.png
├── ThemeContext.jsx   # theme state + context provider
├── App.jsx            # main UI
└── main.jsx           # app entry, wraps App in ThemeProvider
```

## Roadmap

- [ ] Multi-page routing (React Router)
- [ ] Persist theme choice across page navigation
- [ ] Tailwind `dark:` variant refactor

