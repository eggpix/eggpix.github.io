module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("blog-posts/**/*.{png,jpg,jpeg,gif,webp,svg}");

  [
    "apple-touch-icon.png",
    "CNAME",
    "favicon.ico",
    "icon-192.png",
    "icon-512.png",
    "logo.png",
    "manifest.webmanifest",
    "og-preview.png",
    "script.js",
    "styles.css",
  ].forEach((file) => eleventyConfig.addPassthroughCopy(file));

  eleventyConfig.addFilter("dateUtc", (value, format) => {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) {
      throw new Error(`Invalid date: ${value}`);
    }

    if (format === "iso") {
      return date.toISOString().slice(0, 10);
    }

    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(date);
  });

  return {
    dir: {
      includes: "_includes",
      output: "_site",
    },
  };
};
