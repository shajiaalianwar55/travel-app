# Trippy — Tour & Travel Website

A responsive multi-page tour and travel website built with React, following the Tech2 etc Trippy tutorial structure.

## Features

- Reusable components with props
- React Router pages: Home, About, Service, Contact
- Responsive layout for mobile and desktop
- Plain CSS (no UI frameworks)

## Reusable components (9)

| Component | What it does | Props |
|-----------|--------------|--------|
| `Navbar` | Top navigation + mobile menu | Uses `MenuItems` data |
| `Hero` | Full-page / mid hero banner | `cName`, `heroImg`, `title`, `text`, `url`, `btnClass`, `buttonText` |
| `Destination` | Popular destinations section | Composes `DestinationData` |
| `DestinationData` | One destination row (text + images) | `cName`, `heading`, `text`, `img1`, `img2` |
| `Trip` | Recent trips section | Composes `TripData` |
| `TripData` | One trip card | `image`, `heading`, `text` |
| `Footer` | Site footer | Shared across all pages |
| `AboutUs` | About page content | History / mission / vision |
| `ContactForm` | Contact form | Name, email, subject, message |

This meets the assignment requirement of **at least 5 reusable components**.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Author

Shajia Ali Anwar  
shajiaalianwar5@gmail.com
