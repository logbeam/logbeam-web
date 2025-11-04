# frozen_string_literal: true

class BlogPost
  attr_reader :slug, :title, :date, :author, :excerpt, :content, :published

  POSTS_PATH = Rails.root.join("app", "content", "blog")

  def initialize(slug, frontmatter, content)
    @slug = slug
    @title = frontmatter["title"]
    @date = frontmatter["date"]
    @author = frontmatter["author"] || "LogBeam Team"
    @excerpt = frontmatter["excerpt"]
    @published = frontmatter.fetch("published", true)
    @content = content
  end

  def self.all
    return [] unless POSTS_PATH.exist?

    Dir.glob(POSTS_PATH.join("*.md")).map do |file_path|
      slug = File.basename(file_path, ".md")
      from_file(slug)
    end.compact.select(&:published).sort_by(&:date).reverse
  end

  def self.find(slug)
    from_file(slug)
  end

  def self.from_file(slug)
    file_path = POSTS_PATH.join("#{slug}.md")
    return nil unless File.exist?(file_path)

    content = File.read(file_path)
    parsed = FrontMatterParser::Parser.parse_file(file_path)

    new(slug, parsed.front_matter, parsed.content)
  rescue => e
    Rails.logger.error("Error loading blog post #{slug}: #{e.message}")
    nil
  end

  def formatted_date
    date.strftime("%B %d, %Y")
  end

  def html_content
    markdown = Redcarpet::Markdown.new(
      Redcarpet::Render::HTML.new(hard_wrap: true, filter_html: false),
      autolink: true,
      tables: true,
      fenced_code_blocks: true,
      strikethrough: true,
      highlight: true
    )
    markdown.render(content).html_safe
  end
end
