# kesar-bakes

Kesar Bakes – Responsive Landing Page

A responsive landing page for Kesar Bakes, a fictional eggless home bakery in Indore. Built with HTML, CSS and JavaScript.

Live Website

https://junaidalamj781-cyber.github.io/kesar-bakes/

Screenshots

Phone

<img width="470" height="943" alt="Screenshot 2026-12-15 223059" src="https://github.com/user-attachments/assets/9c68be3c-07de-4ea5-b912-66eeb3229f2e" />


Laptop

<img width="1920" height="1200" alt="Screenshot 2026-12-15 223639" src="https://github.com/user-attachments/assets/1e1aafaf-fffa-478a-bc01-32f573481648" />


Features

- Hero, menu cards, offers, why-us, reviews and footer.
- Responsive layout using CSS Grid.
- No sideways scrolling on mobile.
- Images with alt text.
- Enquiry form with labels, required fields and error messages.
## Lighthouse audit report

Tested on the live page in Chrome Lighthouse (Mobile).

| Category | Before | After |
|---|---|---|
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 96 | 100 |
| SEO | 100 | 100 |

### Main problem found
Best Practices dropped to 96 because of the warning "Browser errors were logged to the console". The cause was a missing favicon (a 404 error).

### Fixes made
1. **Added a favicon.** Removed the 404 console error, so Best Practices went from 96 to 100.
2. **Added a theme-color meta tag.** The browser bar on phones now matches the site colour.
3. **Added a canonical link.** It tells search engines the official address of the page.
4. **Added Open Graph tags** (title, description, type). The page shows a proper title and description when shared on WhatsApp and other apps.
5. **Added an author meta tag** to credit the page owner.
6. **Added a robots meta tag** (index, follow) so search engines can index the page.

### Result
All four Lighthouse scores are now 100.
