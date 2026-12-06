# Lumière Parfum

Lumière Parfum is a website for a luxury perfume brand and shop, built as a two-person university project. It is written in plain HTML, CSS and vanilla JavaScript, with no frameworks, and is structured so PHP/MySQL can be added in Phase 2.

## Project structure

```
lumiere-parfum/
├── index.html          Home: hero slider, featured perfumes, brand teaser
├── collection.html     Collection: perfume cards, filter by family, notes guide
├── about.html          About: brand story, perfumers, values, contact form
├── login.html          Login form
├── register.html       Registration form
├── css/
│   ├── style.css       Shared: variables, reset, header/nav, footer, buttons, forms
│   ├── home.css
│   ├── collection.css
│   ├── about.css
│   └── auth.css
├── js/
│   ├── main.js         Shared: mobile nav toggle, active link
│   ├── slider.js
│   ├── collection.js   Filter buttons
│   └── auth.js         Validation, show/hide password
└── images/
```

## Design system

| Token          | Value                                  |
| -------------- | -------------------------------------- |
| Ink black      | `#111111`                              |
| Ivory          | `#F8F4EC`                              |
| Champagne gold | `#C9A96E`                              |
| Deep plum      | `#4A2C3A`                              |
| Soft gray      | `#8A8580`                              |
| Heading font   | Cormorant Garamond                     |
| Body font      | Inter                                  |
| Spacing scale  | `--space-xs` to `--space-xl`           |
| Buttons        | `.btn` (gold fill) and `.btn-outline`  |

All colors, fonts and spacing are defined as CSS variables in `css/style.css` and reused on every page.

## Conventions

- Lowercase file names with no spaces.
- BEM-style class names such as `.card`, `.card__title`.
- No inline styles; layout is done with Flexbox.
- Code is formatted with Prettier (format on save is enabled in `.vscode/settings.json`).

## Pages

| Page            | File              | Content                                                       |
| --------------- | ----------------- | ------------------------------------------------------------- |
| Home            | `index.html`      | Hero slider, featured perfumes, brand teaser                  |
| Collection      | `collection.html` | Perfume cards filtered by scent family, fragrance notes guide |
| About           | `about.html`      | Brand story, perfumers, values, contact form                  |
| Login           | `login.html`      | Login form with show/hide password and validation             |
| Register        | `register.html`   | Registration form with varied input types and validation      |

Every page shares the same header, navigation menu and footer.

## Features

### Shared

- Sticky header with the same navigation on every page; the current page is highlighted by `main.js`.
- Hamburger menu at 992px and below, which closes on link click, on Esc and when the window grows back to desktop width.
- Skip-to-content link for keyboard users.
- Responsive layouts for desktop, tablet (992px and below) and mobile (600px and below), built with Flexbox and media queries.
- One design system: colours, fonts, spacing and buttons all come from CSS variables in `css/style.css`.

### Home (`index.html`)

- Hero slider with 3 slides, prev/next arrows, dot navigation and 5-second autoplay (`slider.js`).
- Autoplay pauses on hover and keyboard focus, and is turned off for visitors who prefer reduced motion.
- Featured perfume cards and a brand teaser with key numbers.

### Collection (`collection.html`)

- 8 perfume cards with a filter by scent family: floral, woody, oriental and fresh (`collection.js`).
- A live count of visible perfumes, announced to screen readers.
- Sticky fragrance notes guide in an `aside`, explaining the note pyramid and the 4 families.

### About (`about.html`)

- Brand story with a timeline, perfumer cards, values and a contact form.

### Login and Register (`login.html`, `register.html`)

- Show/hide password buttons on every password field (`auth.js`).
- Inline validation with messages under each field: required fields, email format, phone format, minimum age, password strength, matching passwords and accepted terms.
- A welcome message after a valid registration, after which the form is cleared.

## Team

| Member   | GitHub                                                 | Responsibilities                                                     |
| -------- | ------------------------------------------------------ | -------------------------------------------------------------------- |
| Person A | [@elza952](https://github.com/elza952)                 | Project setup, shared header/footer, Home, slider, Collection        |
| Person B | [@medinarexheppi](https://github.com/medinarexheppi)   | Login, Register, form validation, show/hide password, About, buttons |

## How to run

1. Clone the repository:
   ```
   git clone https://github.com/elza952/lumiere-parfum.git
   ```
2. Open the `lumiere-parfum` folder in VS Code.
3. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**. The site opens at `http://127.0.0.1:5500`.
4. Use the navigation menu to move between the 5 pages.

No build step or installation is needed. An internet connection is only used to load the Google Fonts; without it the site falls back to Georgia and Arial.

Code is formatted with the **Prettier** extension. Format on save is already enabled in `.vscode/settings.json`.

## Requirements checklist

| #   | Requirement                                                    | Where it is met                                                                                                                       | Done |
| --- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---- |
| 1   | At least 5 linked pages with the same nav menu                 | `index`, `collection`, `about`, `login`, `register`; identical header, nav and footer on every page                                   | ✅   |
| 2   | Semantic HTML                                                  | `header`, `nav`, `main`, `section`, `article`, `aside` and `footer` on every page (Home has no `aside`)                               | ✅   |
| 3   | Login and Register with varied input types                     | text, email, tel, date, password, radio, select and checkbox in `login.html` and `register.html`                                      | ✅   |
| 4   | Show/hide password in JavaScript                               | `js/auth.js`, on all 3 password fields                                                                                                | ✅   |
| 5   | Consistent design with CSS variables                           | Colours, fonts, font sizes, spacing, radius and shadow in `:root` in `css/style.css`; shared `.btn` and `.btn-outline`                | ✅   |
| 6   | Layout with Flexbox                                            | All layout uses Flexbox; no floats, CSS grid or tables are used for layout                                                            | ✅   |
| 7   | Responsive design (992px and 600px)                            | `@media (max-width: 992px)` and `@media (max-width: 600px)` in every CSS file; hamburger menu in `js/main.js`                         | ✅   |
| 8   | Slider with at least 3 slides, prev/next, dots and autoplay    | Home hero slider, `js/slider.js`                                                                                                      | ✅   |
| 9   | Separate HTML/CSS/JS files, readable and formatted             | `css/` and `js/` folders, one shared file plus one file per page; Prettier config in `.prettierrc`                                    | ✅   |
| 10  | Git: public repo, regular commits, equal work, own accounts    | Both members commit from their own accounts across all 10 days; see the commit history                                                | ✅   |
