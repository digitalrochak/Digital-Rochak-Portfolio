# Digital Rochak — Personal Portfolio Website

A modern, responsive personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for **Digital Rochak** (Itahari-2, Sunsari, Nepal).

## Brand Asset Integrity
- `assets/digital-rochak-logo.jpg` — Exact, unaltered copy of the official Digital Rochak logo (SHA-256 verified byte-for-byte match). Displayed with zero CSS filters, blending, or recoloring in the preloader, header, project showcase, and footer.
- `assets/rochak-profile.jpg` — Exact, unaltered portrait photo of Rochak featured in the Hero and About sections.

## Color System (3 Switchable Themes)
| Role | Dark Mode (Default) | Light Mode | Deep Sky Blue Mode |
| --- | --- | --- | --- |
| Background | `#080808` | `#FAFAFA` | `#040B14` |
| Secondary Surface | `#111111` | `#FFFFFF` | `#081423` |
| Primary Text | `#FFFFFF` | `#0A0A0A` | `#F4F9FF` |
| Secondary Text | `#A1A1A1` | `#4D4D4D` | `#9CB6CE` |
| Accent | `#FF7304` (Logo Orange) | `#FF7304` (Logo Orange) | `#00BFFF` (Deep Sky Blue) |
| Accessible Accent Text | `#FF8726` | `#C44E00` | `#38CCFF` |
| Border | `#262626` | `#E3E3DE` | `#152C47` |

Typography uses **Space Grotesk** (display headings), **Inter** (UI & body text), and **JetBrains Mono** (section indices and technical tags).

## File Structure
```text
Digital Rochak New website/
├── index.html                    # Semantic HTML5 markup (Sections 01–08, 10–11)
├── css/
│   └── styles.css                # Full design system, Dark/Light themes, responsive layouts
├── js/
│   └── main.js                   # Theme switch, canvas, modals, filters, AI Lab, form validation
├── assets/
│   ├── digital-rochak-logo.jpg   # Exact untouched brand logo
│   └── rochak-profile.jpg        # Exact untouched hero/about profile portrait
└── README.md                     # Documentation & integration guide
```

## Updating Social Media Links
Open `js/main.js` and replace the URLs in `SITE_CONFIG.socialLinks`:
```js
socialLinks: {
  facebook: 'https://www.facebook.com/YOUR_HANDLE',
  instagram: 'https://www.instagram.com/YOUR_HANDLE',
  linkedin: 'https://www.linkedin.com/in/YOUR_HANDLE',
},
```
All social links in the Contact section and Footer update automatically from that single config object.

## Contact Form Backend Integration
Out of the box, the contact form performs full client-side validation and produces instant, working **Email (`mailto:digitalrochak.official@gmail.com`)** and **WhatsApp (`+977 9817379939`)** dispatch links — with no fake "message sent" claims.

To enable silent background form submissions to your inbox:
1. Create a free form endpoint using **Formspree** (`https://formspree.io/`), **Web3Forms** (`https://web3forms.com/`), or your own backend API.
2. Open `js/main.js` and paste your endpoint URL into `SITE_CONFIG.formEndpoint`:
```js
formEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
```
When set, the form submits asynchronously via `fetch()` with graceful error handling and automatic Email/WhatsApp fallback if offline.

## Key Features
- Exact untouched logo in Header, Footer, Preloader, and Brand Showcase
- Persistent **Dark / Light mode** toggle (`localStorage`) with zero flash on load
- Interactive circuit-trace hero canvas echoing the circuit lines in the Digital Rochak logo
- Animated hero typography, scroll reveals, magnetic buttons, and smooth counters
- 10 interactive service cards with detailed Service Modal drawers that pre-select the Contact Form
- Filterable Featured Projects showcase (honest capability showcase — zero invented clients, results, or testimonials)
- Interactive Expertise skill cards with live detail inspector (no generic progress bars)
- Interactive 4-step Work Process timeline
- Interactive AI & Technology Lab workflow console
- Mobile-first responsive navigation drawer, accessible focus states, `prefers-reduced-motion` support, and SEO/JSON-LD structured data

## Running Locally
Double-click `index.html` in any modern browser, or serve it with any static server (e.g., VS Code Live Server or `npx serve .`).
