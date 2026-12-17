# Better WFH website

A static, responsive website prototype for Better WFH.

## Folder structure

- `index.html` — website markup and contact form
- `assets/css/styles.css` — site styling
- `assets/js/main.js` — mobile navigation and Web3Forms submission handling
- `assets/images/` — locally included workspace imagery and SVG illustrations

## Preview locally

Open `index.html` in a modern browser. No build tools or package installation are required.

## Contact form integration

The contact form submits directly to Web3Forms at `https://api.web3forms.com/submit`. The Web3Forms access key is included in the form's hidden `access_key` field. The visible form retains the original Better WFH fields and styling. For the selected default email template, JavaScript maps the project type and location into the `company` field and combines the project details into the `message` field.

Before publishing, submit a real test inquiry and confirm that it arrives at the verified email address associated with your Web3Forms account. The access key is necessarily present in client-side HTML for a static website; keep domain restrictions or other protections available in your Web3Forms account enabled if offered.

## Before publishing

1. Test the contact form and confirm the email arrives.
2. Confirm the service area and business contact details.
3. Review business-name, domain, and trademark availability.
4. Replace or supplement illustrative artwork with appropriately licensed photography if desired.

The site uses Google Fonts when an internet connection is available and falls back to system sans-serif fonts when offline.
