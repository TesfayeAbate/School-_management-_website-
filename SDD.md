# Software Design Document

## Architecture
The project uses static HTML pages connected by shared navigation and separate page CSS and JavaScript files.

## Shared components
- Header and brand
- Navigation
- Search
- Language switch
- Theme switch
- Footer
- Responsive layout

## Frontend storage
- `nbss-theme`: selected theme
- `nbss-language`: selected language
- `nbss-demo-account`: demonstration registration
- `nbss-demo-session`: demonstration login session

## Form handling
Admission, contact, registration, and login forms use JavaScript validation. Submitted form data is not sent to a server.
