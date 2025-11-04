class BlogController < ApplicationController
  def index
    @posts = BlogPost.all
  end

  def show
    @post = BlogPost.find(params[:slug])

    if @post.nil?
      redirect_to blog_path, alert: "Blog post not found"
    end
  end
end
