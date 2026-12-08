# Greer Janitorial Service website

Built by **SAP Development Solutions, LLC**. Static site (HTML, CSS, JavaScript, Python tools). No database, no logins.

## Pages
| Page | What it does |
|---|---|
| `index.html` | Home: the 4-step path (General Cleaning Tech → Basic → Advanced → Expert), quotes for building owners, the two contractor tracks |
| `certification.html` | The CMI **Certified Cleaning Technician** levels (formerly Certified Custodial Technician), facts from cmi.issa.com, checked Dec 7, 2026 |
| `join.html` | Application for General Cleaning Techs (no certification) and Certified Cleaning Technicians. Both are independent contractor (1099) roles |
| `contact.html` | Quote request for building owners and managers |
| `404.html` | Page-not-found |

## How to update
Everything that changes is in **`data.js`**: name, phone, email, service area, services, building types, social links. Empty fields stay hidden.

**Forms:** when someone presses Send, their email app opens with everything filled in, addressed to the `email` in `data.js`. Until that email is filled in, the forms show "Online requests are coming soon." with the Send button switched off.

## Must fill in before launch
- [ ] Confirm spelling: **Greer** (used everywhere) vs "Geer"
- [ ] Phone, email, service area, owner name
- [ ] Logo and real photos (crew, equipment, buildings)
- [ ] The services Greer actually offers (only "Commercial janitorial cleaning" is listed now)
- [ ] Have a lawyer review the 1099 contractor wording before recruiting
- [ ] At launch: delete `robots.txt` (it currently blocks search engines) and remove `<meta name="robots" content="noindex">` from each page (ask Claude to do it)

## What the site does NOT claim
- Greer does not issue the certification. CMI (ISSA's Cleaning Management Institute) does; the footer says so.
- No claim that Greer is a CMI-authorized trainer, and no claim that every tech is certified.
- No reviews, client names, prices, pay rates or years in business.

## Put it online (GitHub Pages)
1. Create a public repo, e.g. `greer-janitorial`.
2. **Add file → Upload files**, drag in everything, **Commit changes**.
3. **Settings → Pages → Deploy from a branch → main → / (root) → Save**.
4. Open `https://junearness.github.io/greer-janitorial/`.

## Tools
`python3 tools/check_links.py .` checks every link.
