# Smiles Without Boarders — Website starter

A responsive, static five-page website for Smiles Without Boarders (Tabasamu Bila Mipaka).

## Files
- `index.html` — Home
- `about.html` — About, mission, values, governance and board
- `work.html` — Programme areas
- `impact.html` — Cumulative education support and impact approach
- `get-involved.html` — Partnership, volunteering, giving enquiry and contact
- `assets/styles.css` — Responsive visual system
- `assets/site.js` — Mobile navigation and current-year footer

## Preview locally
1. Unzip this folder.
2. Open `index.html` in a browser. For best results, use a local static server (for example, VS Code Live Server).
3. The site uses Google Fonts and Unsplash-hosted photos, so those visual assets need an internet connection.

## Publish
This is a static site and can be hosted on GitHub Pages, Netlify, Cloudflare Pages, or any conventional web host. Upload the contents of this folder (not the enclosing ZIP) to the hosting provider's publish directory.

## Before going live
1. Confirm the organisation's registration details and the spelling/capitalisation of its name.
2. Confirm the Board approves the public biographies, programme descriptions and impact figures.
3. Add real, consented photographs from the organisation's work. Do not publish identifiable images or stories of children without appropriate informed consent and safeguarding review.
4. Confirm donation channels directly with the Board. Bank details have deliberately not been published in this starter version.
5. Publish only policies and governance documents that have been formally approved for public release.
6. Add a privacy notice and safeguarding/child-protection contact process before collecting personal information or beneficiary enquiries.
7. Replace the email and phone links if the organisation changes its official contact channels.

## Important implementation note
The contact and giving links open the visitor's email application. There is no backend, online payment gateway, newsletter subscription, analytics, or database in this starter version. Those require separate configuration and security review.


## News & Stories publishing
- `news.html` is the article listing page; `article.html` displays each article.
- `content/news.json` stores the articles. Only entries with `published: true` appear publicly.
- `/admin/` is the editorial interface powered by Decap CMS. It lets authorised editors create articles, write content, upload images, and publish/unpublish posts.
- The CMS requires the site to be deployed from a GitHub repository and a GitHub OAuth provider to be configured. In `admin/config.yml`, replace the repository and domain placeholders and configure `base_url` / `auth_endpoint` for the OAuth service. Do not publish GitHub credentials or OAuth secrets in this repository.
- For a simpler launch without the CMS login configured, an authorised site maintainer can add article objects to `content/news.json`; the site will display published entries automatically.

### Article fields
Each article has a title, URL slug, publication date, author, category, summary, optional featured image, image description, article body, and published status. Use the `published` switch to keep drafts off the public site.

### Safeguarding and editorial checks
Obtain informed consent before publishing identifiable community members, especially children. Avoid publishing beneficiary names, contact details, school records, or other sensitive personal information. Have an authorised SWB editor review accuracy, permissions, and safeguarding before switching an article to published.
