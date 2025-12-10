# SE Factory Hiring Portal (Frontend)

A React-based hiring portal that lets employers browse and shortlist graduates across SE Factory bootcamps.

## Core Features
- Bootcamp switcher (FSE/FSW, FSD, UIX) with per-bootcamp theming and URL-based selection.
- Graduate catalog backed by the `students/filter` API, sorted by priority then name.
- Rich filters: project types, technologies/languages, data visualization & database tech (FSD), and “Only Favorites”.
- Favorites management: toggle/save favorites via API and reflect state on cards.
- Student cards with cover, avatar, project types, and an expanded modal showing video/demo, resume/PDF, GitHub, project links, and Calendly booking.
- Analytics hooks: portal access, searches, hovers, project clicks, GitHub/link clicks, and interview bookings.
- Authenticated access: Auth0 + `se-token` cookie; protected routes gate the portal and fetch the current user before render.
- Responsive UI built with MUI and custom SCSS, with bootcamp-specific accent colors.

## Tech Stack
- React 17, React Router, React Query
- MUI (+ emotion/styles) and SCSS
- Axios with Auth0 auth headers and environment-based API host
- qs for filter serialization

## Key Paths
- Portal page and filters: `src/pages/HiringPortal/`
- Bootcamp select: `src/components/ui-components/NavbarSelect/`
- Student cards & modal: `src/components/HiringCard/`, `src/components/HiringDialog/`
- Auth guard: `src/router/AuthRoute/`
- API layer & hooks: `src/api/`

## Running Locally
```
npm install
npm start
```
Ensure `REACT_APP_API_HOST` is set to the backend base URL (e.g., `https://api.example.com/`).
