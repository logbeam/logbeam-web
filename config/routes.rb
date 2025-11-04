Rails.application.routes.draw do
  # Root
  root "pages#home"

  # Static pages
  get "why", to: "pages#why"
  get "platforms", to: "pages#platforms"
  get "pricing", to: "pages#pricing"
  get "changelog", to: "pages#changelog"
  get "docs", to: "pages#docs"

  # Blog
  get "blog", to: "blog#index", as: :blog
  get "blog/:slug", to: "blog#show", as: :blog_post

  # Health check
  get "up" => "rails/health#show", as: :rails_health_check
end
