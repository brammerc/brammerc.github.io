# Run with bundle exec ruby _build.rb from the repository root.
ENV["JEKYLL_ENV"] = "production"
require "jekyll"
# Jekyll 3's default writer skips Logger initialization on Ruby 3.3.
Jekyll.logger = Logger.new($stdout)
Jekyll::Commands::Build.process("destination" => "_preview")
