---
title: "Welcome to LogBeam"
date: 2025-01-15
author: "LogBeam Team"
excerpt: "Introducing LogBeam - A self-hosted, real-time log aggregation platform that gives you complete control over your logs."
published: true
---

We're excited to introduce **LogBeam**, a self-hosted log aggregation platform that puts you back in control of your application logs.

## Why LogBeam?

In today's cloud-native world, logging is essential for debugging, monitoring, and understanding your applications. However, traditional SaaS logging solutions come with challenges:

- **Cost unpredictability**: Pricing based on log volume can lead to unexpected bills
- **Data privacy concerns**: Your sensitive logs are stored on third-party servers
- **Vendor lock-in**: Migrating between providers is difficult
- **Compliance issues**: Regulated industries require data to stay on-premises

LogBeam solves these problems by offering a **self-hosted solution** that you can run on your own infrastructure.

## Key Features

### Real-Time Log Streaming

Watch your logs as they arrive with our real-time streaming interface. No need to refresh the page - logs appear instantly.

### Simple Setup

Get started in minutes with our Docker-based deployment. No complex configuration or external dependencies required.

### SQLite-First Architecture

Built on SQLite for simplicity and reliability. No need to manage PostgreSQL, Redis, or other services.

### Language Support

We provide official SDKs for:

- Ruby (Rails support included)
- Python
- JavaScript/Node.js
- Go
- And more coming soon!

### Sentry Compatibility

Already using Sentry? LogBeam supports Sentry's SDK format, making migration seamless.

## Getting Started

Setting up LogBeam is straightforward:

```bash
# Pull the Docker image
docker pull logbeam/logbeam

# Run LogBeam
docker run -p 3000:3000 logbeam/logbeam
```

Then install our Ruby gem:

```ruby
# Gemfile
gem 'logbeam'

# config/initializers/logbeam.rb
LogBeam.configure do |config|
  config.api_key = ENV['LOGBEAM_API_KEY']
  config.endpoint = 'https://your-logbeam-instance.com'
end
```

That's it! Your logs will start flowing into LogBeam immediately.

## What's Next?

We're continuously improving LogBeam with new features and SDKs. Stay tuned for:

- Advanced filtering and search capabilities
- Alert notifications
- Team collaboration features
- More language SDKs

Follow our [changelog](/changelog) to stay updated on new releases.

## Try It Today

Ready to take control of your logs? [Get started with LogBeam](/) today!
