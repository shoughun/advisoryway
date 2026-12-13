# Advisory Way Europa — Jekyll Website

A responsive Jekyll corporate website for Advisory Way Europa, an international advisory network coordinated from Barcelona.

## Run locally

```sh
bundle install
bundle exec jekyll serve
```

Open `http://localhost:4000`.

## Configure

Edit `_config.yml`:

- `contact.formspree_endpoint`: replace `YOUR_FORMSPREE_ID` with the Formspree endpoint for the contact form.
- `contact.email`: update the public company email.
- `contact.phone`: update the public phone number.
- `contact.headquarters`: update the headquarters location.
- `analytics.google_id`: set to a Google Analytics 4 measurement ID or leave the placeholder to disable analytics.

## Content

- Navigation: `_data/navigation.yml`
- Services: `_data/services.yml`
- Countries: `_data/countries.yml`
- Service detail collections: `_services/*.md`
- Advisor profile collections: `_advisors/*.md`
- Pricing: `pricing.md`
- Insights: `_posts/*.md` remain available for optional article pages

Advisor and service records use Jekyll front matter. All names, photographs, testimonials and contact details should be replaced with approved information before publishing.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. In repository Settings → Pages, select the branch and `/ (root)` folder.
3. Set `url` and `baseurl` in `_config.yml` if publishing below a project path.
4. Replace placeholder Formspree, email, analytics and privacy details before launch.

The site uses Jekyll 4-compatible Liquid and plugins supported by GitHub Pages builds.
