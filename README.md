# LogBeam Website

Marketing website for LogBeam - A self-hosted log aggregation platform.

## Features

- **Marketing Pages**: Home, Why LogBeam, Platforms, Changelog, Documentation
- **Markdown Blog**: Write blog posts in Markdown with frontmatter support
- **Modern Stack**: Rails 8.1, Tailwind CSS, Turbo, Stimulus
- **SQLite-First**: Simple, reliable data storage
- **Responsive Design**: Mobile-friendly, clean UI

## Tech Stack

- **Rails** 8.1.1
- **Tailwind CSS** 4.x for styling
- **Turbo** & **Stimulus** for interactivity
- **SQLite** for database
- **Redcarpet** for Markdown parsing
- **FrontMatterParser** for blog post metadata

## Getting Started

### Prerequisites

- Ruby 3.3+ (see `.ruby-version`)
- Bundler

### Installation

```bash
# Install dependencies
bundle install

# Setup database
bin/rails db:setup

# Start development server
bin/dev
```

Visit `http://localhost:3000`

## Blog Posts

Blog posts are written in Markdown with YAML frontmatter and stored in `app/content/blog/`.

### Creating a New Blog Post

Create a new file in `app/content/blog/` with the `.md` extension:

```markdown
---
title: "Your Post Title"
date: 2025-01-15
author: "Author Name"
excerpt: "A brief summary of your post"
published: true
---

Your post content in Markdown...
```

The filename (without `.md`) becomes the URL slug: `/blog/your-filename`

### Frontmatter Fields

- `title` (required): Post title
- `date` (required): Publication date
- `author` (optional): Author name (defaults to "LogBeam Team")
- `excerpt` (required): Short description for the index page
- `published` (optional): Set to `false` to hide the post

## Project Structure

```
app/
├── content/
│   └── blog/              # Markdown blog posts
├── controllers/
│   ├── blog_controller.rb # Blog index and show actions
│   └── pages_controller.rb # Static marketing pages
├── models/
│   └── blog_post.rb       # Blog post model (loads from filesystem)
└── views/
    ├── blog/              # Blog templates
    ├── pages/             # Marketing page templates
    └── shared/            # Header and footer partials
```

## Deployment

The app includes:
- **Dockerfile** for containerized deployment
- **Kamal** configuration for easy deployment
- **Solid Queue, Cache, Cable** for background jobs and caching

Deploy with Kamal:

```bash
kamal setup
kamal deploy
```

## Development

```bash
# Start server with live reloading
bin/dev

# Rails console
bin/rails console

# Run linter
bundle exec rubocop

# Security audits
bin/brakeman
bin/bundler-audit
```

## Contributing

This is the marketing website for LogBeam. For the main application, see the `logbeam-app` repository.
