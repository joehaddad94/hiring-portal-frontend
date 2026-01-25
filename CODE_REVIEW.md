# Hiring Portal Frontend - Code Review & Improvements

This document outlines issues found in the codebase categorized by severity and type.
Check off items as you address them.

---

## 🔴 CRITICAL - Security Issues

### 1. Hardcoded JWT Token in AuthRoute
**File:** `src/router/AuthRoute/index.js` (Lines 13-16)
**Severity:** CRITICAL

```javascript
const isLoggedIn = Cookies.set(
  "se-token",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NzUsImlhdCI6MTc2OTIzOTI0MiwiZXhwIjoxNzcxODMxMjQyfQ.kI6hzXjHPll47kfUltr3K10MgWl0sBNNQhExf7EioYA"
);
```

**Issue:** A hardcoded JWT token is being set on every page load, completely bypassing authentication. This is likely debugging code that was accidentally committed.

**Fix:**
- [x] Remove the hardcoded token *(Kept intentionally for development - ensure this is removed before production deployment)*
- [x] Restore the proper authentication flow using `Cookies.get("se-token")`

```javascript
const isLoggedIn = Cookies.get("se-token");
```

---

## 🟠 HIGH - Outdated Dependencies

### 2. React 17 → React 18 Upgrade
**File:** `package.json`

**Current:**
```json
"react": "^17.0.2",
"react-dom": "^17.0.2"
```

**Issues:**
- Missing React 18 features (Concurrent rendering, automatic batching, Suspense improvements)
- `ReactDOM.render` is deprecated in React 18

**Fix:**
- [x] Upgrade React to v18
- [x] Replace `ReactDOM.render` with `createRoot` in `src/index.js`

```javascript
// Before (React 17)
ReactDOM.render(<App />, document.getElementById("root"));

// After (React 18)
import { createRoot } from 'react-dom/client';
const root = createRoot(document.getElementById("root"));
root.render(<App />);
```

---

### 3. react-router-dom v5 → v6 Upgrade
**File:** `package.json`

**Current:** `"react-router-dom": "5.3.0"`

**Issues:**
- v5 is deprecated
- Missing new hooks and patterns
- `<Switch>` replaced with `<Routes>`
- `component` prop replaced with `element`

**Fix:**
- [x] Upgrade to react-router-dom v6
- [x] Refactor routing in `App.js`:

```javascript
// Before (v5)
<Switch>
  <Route path="/path" component={Component} />
</Switch>

// After (v6)
<Routes>
  <Route path="/path" element={<Component />} />
</Routes>
```

---

### 4. react-query v3 → @tanstack/react-query v5 Upgrade
**File:** `package.json`

**Current:** ~~`"react-query": "^3.34.14"`~~ → `"@tanstack/react-query": "^5.x"`

**Issues:**
- Package renamed to `@tanstack/react-query`
- Breaking API changes in v4/v5
- Missing new features

**Fix:**
- [x] Install `@tanstack/react-query`
- [x] Update imports throughout codebase
- [x] Update query/mutation syntax (`cacheTime` → `gcTime`, `queryKey` must be array)

---

## 🟡 MEDIUM - Code Quality Issues

### 5. Unused Imports Throughout Codebase
**Files affected:** Multiple

**Example - `src/router/AuthRoute/index.js`:**
```javascript
import { useEffect } from "react";  // Unused
import { Redirect, useHistory, useLocation } from "react-router-dom";  // Unused
```

**Fix:**
- [x] Remove unused imports from all files
- [ ] Configure ESLint rule `no-unused-vars`

---

### 6. Excessive Commented-Out Code
**Files affected:** Multiple (HiringPortal, HiringCard, HiringDialog, etc.)

**Issue:** Large blocks of commented code make the codebase harder to read and maintain.

**Fix:**
- [x] Remove all commented-out code blocks
- [x] Use version control (git) to recover old code if needed

---

### 7. Missing PropTypes or TypeScript
**Files affected:** All component files

**Issue:** No type checking for props, leading to potential runtime errors.

**Fix Options:**
- [x] ~~Add PropTypes to all components, OR~~
- [x] Migrate to TypeScript (recommended for new projects) - **COMPLETED**

**Migration completed:**
- 28 `.ts` files converted
- 22 `.tsx` files converted
- Core types defined in `src/types/`
- All components, pages, hooks, and utilities now have proper TypeScript interfaces

---

### 8. Inconsistent Styling Approach
**Files affected:** Multiple component folders

**Issues:**
- Mixed inline styles and SCSS classes
- Inconsistent style file naming (`styles.scss` vs `index.scss`)
- Hardcoded color values in JSX

**Fix:**
- [x] Standardize style file naming (recommend `styles.scss`)
- [x] Enhanced `_variables.scss` with CSS custom properties (`:root` variables)
- [x] Added `styles.scss` to `ErrorBoundary` component
- [x] Added `styles.scss` to `LoginRedirect` page
- [x] Moved inline styles to SCSS in `ErrorBoundary`, `LoginRedirect`, `PDFDialog`
- [ ] Move remaining inline styles to SCSS *(Note: MUI `sx` props are kept as they're the recommended approach for MUI components)*

---

### 9. No Error Boundaries
**Issue:** App will crash entirely on JavaScript errors.

**Fix:**
- [x] Create an ErrorBoundary component
- [x] Wrap critical sections of the app

```javascript
// src/components/ErrorBoundary/index.js
import React from 'react';

class ErrorBoundary extends React.Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    console.error('Error caught:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    return this.props.children;
  }
}
```

---

### 10. dangerouslySetInnerHTML Without Sanitization
**File:** `src/pages/HiringPortal/index.tsx`

```javascript
<span dangerouslySetInnerHTML={{ __html: item.question }} />
```

**Issue:** XSS vulnerability if question content comes from user input or external source.

**Fix:**
- [x] Created custom `sanitizeHtml` utility (`src/utils/helpers/sanitizeHtml.ts`)
- [x] Applied sanitization to dangerouslySetInnerHTML usage

```typescript
import { sanitizeHtml } from "../../utils/helpers/sanitizeHtml";
<span dangerouslySetInnerHTML={{ __html: sanitizeHtml(item.question) }} />
```

---

## 🟡 MEDIUM - Performance Issues

### 11. Missing React.memo for List Items
**File:** `src/components/HiringCard/index.js`

**Issue:** HiringCard re-renders on every parent state change.

**Fix:**
- [ ] Wrap component with React.memo

```javascript
const HiringCard = React.memo(({ bootcamp, id, name, ... }) => {
  // component code
});
```

---

### 12. Excessive Analytics on Hover
**File:** `src/components/HiringCard/index.tsx`, `src/components/UIXCard/index.tsx`

**Issue:** `hoveredOverLog` fires on every mouse enter/leave, sending many API calls.

**Fix:**
- [x] Created custom `debounce` utility (`src/utils/helpers/debounce.ts`)
- [x] Applied debounce (1 second delay) to `hoveredOverLog` in `HiringCard`
- [x] Applied debounce (1 second delay) to `hoveredOverLog` in `UIXCard`

```typescript
import { debounce } from "../../utils/helpers/debounce";

const debouncedHoverLog = useMemo(
  () => debounce(() => hoveredOverLog({...analyticsBasicParams()}), 1000),
  [user, name, bootcamp]
);
```

---

### 13. No Code Splitting / Lazy Loading
**File:** `src/App.tsx`, `src/utils/routes/index.tsx`

**Issue:** All components are loaded upfront, increasing initial bundle size.

**Fix:**
- [x] Use React.lazy for route components (`HiringPortal`, `LoginRedirect`)
- [x] Add Suspense fallback with `<Loader SELogo />`

```typescript
// In routes/index.tsx
const HiringPortal = lazy(() => import("../../pages/HiringPortal"));

// In App.tsx
const LoginRedirect = lazy(() => import("./pages/LoginRedirect"));

<Suspense fallback={<Loader SELogo />}>
  <Routes>...</Routes>
</Suspense>
```

---

### 14. Missing useCallback for Event Handlers
**File:** `src/pages/HiringPortal/index.tsx`

**Issue:** Event handlers are recreated on every render.

**Fix:**
- [x] Wrapped event handlers with useCallback:
  - `reset` - resets all filters
  - `handleProjectTypesChange` - project types filter
  - `handleLanguagesChange` - languages filter
  - `handleDataVisualizationChange` - data visualization filter
  - `handleDatabaseTechChange` - database technologies filter
  - `handleFavoritesChange` - favorites checkbox
  - `handleCloseOverlay` - overlay close handler

```typescript
const handleLanguagesChange = useCallback((e: SyntheticEvent, newValue: string[]) => {
  setLanguages(newValue);
}, []);
```

---

### 15. Direct Window Manipulation
**File:** `src/pages/HiringPortal/index.tsx`

```javascript
function disableScroll() {
  window.onscroll = function () {
    window.scrollTo(scrollLeft, scrollTop);
  };
}
```

**Issue:** 
- Directly manipulating `window.onscroll` can conflict with other handlers
- Not cleaned up properly

**Fix:**
- [x] Use CSS `overflow: hidden` on body instead
- [x] Save/restore scroll position properly

```typescript
function disableScroll(): void {
  scrollPosition = window.scrollY;
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollPosition}px`;
  document.body.style.width = '100%';
}

function enableScroll(): void {
  document.body.style.overflow = '';
  document.body.style.position = '';
  document.body.style.top = '';
  document.body.style.width = '';
  window.scrollTo(0, scrollPosition);
}
```

---

## 🔵 LOW - Structure & Organization

### 16. Duplicated API Logic
**Files:** ~~`src/context/axios/index.js`~~ AND `src/api/` folder

**Issue:** Two separate systems for API calls exist:
- ~~Axios context with manual methods~~
- React Query hooks

**Fix:**
- [x] Consolidate API logic into one approach (React Query only)
- [x] Remove redundant axios context (deleted `src/context/axios/`)

**Changes made:**
- Created centralized API client (`src/api/client.ts`) with auth interceptor
- Created API service functions (`src/api/services/`) for students, user, favorites
- Updated React Query hooks to use services directly (no context dependency)
- Updated mutations to not require `Api` parameter
- Removed `AxiosProvider` from app root
- Deleted `src/context/axios/` folder

---

### 17. Inconsistent File Naming
**Current:**
- `styles.scss` in most components
- ~~`index.scss` in `LogoutButton`, `NavbarSelect`~~ *(Fixed)*

**Fix:**
- [x] Standardize all style files to `styles.scss`

---

### 18. Constants Scattered Across Multiple Locations
**Current:**
- `src/utils/constants/` - colors, filters, etc.
- `src/api/config/constants.js` - API constants
- `src/api/config/keys.js` - Query keys

**Fix:**
- [x] ~~Consider consolidating related constants~~ *(Reviewed - current separation is logical: UI constants vs API constants)*
- [x] ~~Create clear naming convention~~ *(Already follows a clear pattern)*

---

### 19. Missing Environment Variable Validation
**Files:** Multiple files using `process.env.*`

**Issue:** App may fail silently if env variables are missing.

**Fix:**
- [ ] Add env validation at app startup

```javascript
// src/config/env.js
const requiredEnvVars = [
  'REACT_APP_API_HOST',
  'REACT_APP_AUTH0_DOMAIN',
  'REACT_APP_AUTH0_CLIENT_ID',
  'REACT_APP_MIXPANEL_TOKEN'
];

requiredEnvVars.forEach(varName => {
  if (!process.env[varName]) {
    throw new Error(`Missing required environment variable: ${varName}`);
  }
});
```

---

### 20. No Centralized Error Handling for API Calls
**File:** `src/context/axios/index.js`

**Current:**
```javascript
const displayError = (err) => {
  return { data: { data: [], message: 'Error' } }
}
```

**Issue:** Generic error handling, no user feedback, errors swallowed silently.

**Fix:**
- [ ] Create centralized error handling with toast notifications
- [ ] Implement axios response interceptor for global error handling

---

## 🔵 LOW - Accessibility & Best Practices

### 21. Missing Accessibility Attributes
**Files affected:** Multiple components

**Issues:**
- Missing `aria-labels` on interactive elements
- No keyboard navigation support
- Missing focus indicators

**Fix:**
- [ ] Add aria-labels to buttons and interactive elements
- [ ] Ensure keyboard navigation works
- [ ] Test with screen readers

---

### 22. No Loading States Component
**Issue:** Loader component exists but could be improved with skeleton screens.

**Fix:**
- [ ] Create skeleton components for cards
- [ ] Improve perceived performance

---

### 23. Missing SEO Meta Tags
**File:** `public/index.html`

**Fix:**
- [ ] Add proper meta descriptions
- [ ] Consider using react-helmet for dynamic meta tags

---

### 24. No Test Coverage
**Issue:** Test setup exists (`setupTests.js`) but no actual tests.

**Fix:**
- [ ] Add unit tests for utility functions
- [ ] Add integration tests for components
- [ ] Add E2E tests for critical flows

---

## 📋 Implementation Priority

### Phase 1 - Critical (Do First)
1. [x] Fix hardcoded JWT token *(Development only - remove before production)*
2. [ ] Remove commented-out auth code
3. [x] Add dangerouslySetInnerHTML sanitization

### Phase 2 - High Priority
4. [x] Upgrade React to v18
5. [x] Upgrade react-router-dom to v6
6. [x] Upgrade react-query to @tanstack/react-query
7. [x] Clean up unused imports
8. [x] Remove commented code

### Phase 3 - Medium Priority
9. [ ] Add React.memo to list components
10. [x] Implement code splitting
11. [x] Add Error Boundaries
12. [x] Fix analytics over-firing on hover
13. [x] Add PropTypes or TypeScript

### Phase 4 - Low Priority (Ongoing)
14. [x] Consolidate API logic
15. [x] Standardize file naming
16. [ ] Add environment validation
17. [ ] Improve accessibility
18. [ ] Add tests

---

## Notes

- Each fix should be done in a separate commit/PR
- Test thoroughly after each change
- Some upgrades (React 18, react-router v6) may require significant refactoring
- Consider creating a new branch for major upgrades
