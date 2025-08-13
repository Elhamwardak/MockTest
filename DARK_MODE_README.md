# Dark Mode Implementation

## Overview
The AdminLayout now includes a fully functional dark mode toggle that works across all components. The dark mode state is persisted in localStorage and automatically applies to the entire application.

## How It Works

### 1. Dark Mode Toggle
- Located in the Settings sidebar (click the settings gear icon in the header)
- The toggle button shows a sun icon for light mode and moon icon for dark mode
- Click the toggle to switch between themes

### 2. Automatic Theme Detection
- On first visit, the app checks for a saved theme preference in localStorage
- If no preference is saved, it automatically detects the user's system preference
- The theme preference is remembered across browser sessions

### 3. CSS Variable System
- All colors are defined using CSS custom properties (variables)
- Dark mode automatically overrides these variables when the `dark` class is applied
- Components automatically adapt without needing individual dark mode styles

## Implementation Details

### CSS Variables
The app uses a comprehensive set of CSS variables for colors:

```css
:root {
  --primary-500: #3b82f6;
  --secondary-50: #f8fafc;
  --secondary-100: #f1f5f9;
  /* ... more variables ... */
}

.dark {
  --primary-500: #3b82f6; /* Same primary colors */
  --secondary-50: #0f172a; /* Dark backgrounds */
  --secondary-100: #1e293b;
  /* ... dark mode overrides ... */
}
```

### JavaScript Integration
The AdminLayout component manages the dark mode state:

```jsx
const [darkModeOn, setDarkModeOn] = useState(false);

// Initialize theme from saved preference or system setting
useEffect(() => {
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme === 'dark' || storedTheme === 'light') {
    setDarkModeOn(storedTheme === 'dark');
    return;
  }
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setDarkModeOn(prefersDark);
}, []);

// Apply/remove global dark class and persist preference
useEffect(() => {
  const rootEl = document.documentElement;
  if (darkModeOn) {
    rootEl.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    rootEl.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
}, [darkModeOn]);
```

## Components That Support Dark Mode

### 1. Layout Components
- AdminLayout sidebar and header
- Settings sidebar
- Notifications sidebar
- Main content area

### 2. UI Components
- Dashboard cards
- Data tables
- Forms and inputs
- Buttons and badges
- Charts and graphs
- Modals and dialogs

### 3. Navigation
- Sidebar navigation items
- Header buttons
- Mobile menu
- Floating action button (FAB)

## Adding Dark Mode to New Components

### 1. Use CSS Variables
Instead of hardcoded colors, use CSS variables:

```css
/* ❌ Don't do this */
.my-component {
  background: #ffffff;
  color: #374151;
  border: 1px solid #e5e7eb;
}

/* ✅ Do this instead */
.my-component {
  background: var(--secondary-50);
  color: var(--secondary-800);
  border: 1px solid var(--secondary-300);
}
```

### 2. Add Dark Mode Styles
Add dark mode overrides using the `.dark` class:

```css
.dark .my-component {
  background: var(--secondary-800);
  color: var(--secondary-200);
  border-color: var(--secondary-600);
}
```

### 3. Test Both Themes
Always test your components in both light and dark modes to ensure proper contrast and readability.

## Tailwind CSS Integration

The app is configured with `darkMode: 'class'` in `tailwind.config.js`, which means:

- Dark mode is controlled by the `dark` class on the HTML element
- Tailwind's dark mode utilities (e.g., `dark:bg-gray-800`) work automatically
- You can use Tailwind's dark mode variants alongside custom CSS variables

## Browser Support

- Modern browsers with CSS custom properties support
- Automatic fallback to light mode for older browsers
- Graceful degradation for users with JavaScript disabled

## Accessibility

- High contrast ratios maintained in both themes
- Smooth transitions between themes (300ms)
- No flashing or jarring color changes
- Respects user's system preference by default

## Troubleshooting

### Dark Mode Not Working
1. Check if the `dark` class is applied to the HTML element
2. Verify CSS variables are properly defined
3. Ensure no hardcoded colors are overriding CSS variables

### Theme Not Persisting
1. Check localStorage for theme preference
2. Verify the useEffect hooks are running properly
3. Check browser console for errors

### Components Not Adapting
1. Ensure components use CSS variables instead of hardcoded colors
2. Add appropriate dark mode styles using the `.dark` class
3. Test with the dark mode toggle in the settings sidebar

## Future Enhancements

- Additional theme options (e.g., high contrast, sepia)
- Automatic theme switching based on time of day
- Custom color palette support
- Theme import/export functionality
- Accessibility improvements for colorblind users
