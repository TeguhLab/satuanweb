# Melastomataceae Archive

A comprehensive botanical database and research archive for the Melastomataceae family, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

![Melastomataceae Archive](public/images/og-image.jpg)

## Features

- **Complete Taxonomic Database**: Browse species by genus with detailed morphological descriptions
- **Content Collections**: Easy content management using Astro's built-in content collections
- **Responsive Design**: Mobile-first design that works on all devices
- **Fast Performance**: Static site generation for optimal loading speeds
- **SEO Optimized**: Meta tags, Open Graph, and structured data for better search visibility
- **Modern UI**: Clean, elegant design with botanical-themed color palette

## Tech Stack

- **Framework**: [Astro](https://astro.build) v4.5+
- **Styling**: [Tailwind CSS](https://tailwindcss.com) v3.4+
- **Typography**: Playfair Display (serif) + Inter (sans-serif)
- **Content**: Markdown with Zod schema validation
- **Deployment**: GitHub Pages

## Project Structure

```
├── src/
│   ├── components/       # Reusable Astro components
│   ├── content/          # Content collections (species, blog)
│   │   ├── species/      # Species markdown files
│   │   └── blog/         # Blog post markdown files
│   ├── layouts/          # Page layouts
│   ├── pages/            # Route pages
│   │   ├── about/        # About page
│   │   ├── blog/         # Blog index and posts
│   │   ├── taxonomy/     # Species catalog
│   │   └── index.astro   # Home page
│   └── styles/           # Global CSS styles
├── public/               # Static assets
├── astro.config.mjs      # Astro configuration
├── tailwind.config.mjs   # Tailwind CSS configuration
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/melastomataceae-archive.git
cd melastomataceae-archive
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:4321`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Adding Content

### Adding a New Species

1. Create a new markdown file in `src/content/species/`
2. Use the following frontmatter structure:

```yaml
---
title: "Genus species"
author: "Author abbreviation"
genus: "Genus"
status_iucn: "Least Concern"  # See config for valid values
distribution: ["Country1", "Country2"]
image: "/images/species/genus-species.jpg"  # Optional
common_name: "Common name"  # Optional
year_described: 1753  # Optional
habitat: "Description of habitat"  # Optional
description: "Brief description"  # Optional
tags: ["tag1", "tag2"]  # Optional
pubDate: 2024-01-15
---
```

3. Write the species description in Markdown format
4. Save the file - it will automatically appear in the taxonomy page

### Adding a Blog Post

1. Create a new markdown file in `src/content/blog/`
2. Use the following frontmatter structure:

```yaml
---
title: "Your Blog Post Title"
description: "Brief description of the post"
pubDate: 2024-01-15
author: "Your Name"
tags: ["research", "taxonomy"]
featured: false  # Set to true for featured posts
---
```

3. Write your blog post content in Markdown
4. Save the file

## Customization

### Colors

The site uses a botanical color palette defined in `tailwind.config.mjs`:

- Primary: `botanical-900` (#064e3b)
- Secondary: `botanical-600` (#059669)
- Accent: `botanical-100` (#d1fae5)

### Fonts

- **Serif** (scientific names): Playfair Display
- **Sans-serif** (body text): Inter

### Navigation

Edit the `navItems` array in `src/layouts/Layout.astro` to modify navigation links.

## Deployment

This site is configured for deployment to GitHub Pages using GitHub Actions.

### Setup

1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Set Source to "GitHub Actions"
4. The site will automatically deploy on pushes to the `main` branch

### Manual Deployment

You can also trigger deployment manually from the Actions tab.

## Contributing

We welcome contributions from the botanical community! Here's how you can help:

1. **Add species data**: Submit new species descriptions or updates
2. **Share research**: Write blog posts about your Melastomataceae research
3. **Report issues**: Found a bug? Open an issue on GitHub
4. **Suggest features**: Have an idea? We'd love to hear it

### Contribution Guidelines

- Follow the existing content structure and formatting
- Include proper citations for all scientific claims
- Use high-quality images when available
- Respect copyright and intellectual property rights

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

Content (species descriptions, blog posts) is licensed under [Creative Commons BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Acknowledgments

- Built with [Astro](https://astro.build)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Fonts by [Google Fonts](https://fonts.google.com)
- Icons from [Heroicons](https://heroicons.com)

## Contact

For questions, suggestions, or collaboration inquiries:

- Email: research@melastomataceae.org
- GitHub Issues: [github.com/your-username/melastomataceae-archive/issues](https://github.com/your-username/melastomataceae-archive/issues)

---

<p align="center">
  <em>Dedicated to the study and conservation of Melastomataceae</em>
</p>
# melas
# webmelast
