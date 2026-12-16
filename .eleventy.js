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

  eleventyConfig.addFilter("paginationWindow", (hrefs, currentPage) => {
    if (!Array.isArray(hrefs)) {
      throw new TypeError("Pagination links must be an array.");
    }

    const visibleCount = Math.min(5, hrefs.length);
    const pageNumber = Math.max(0, Math.min(currentPage, hrefs.length - 1));
    const start = Math.max(
      0,
      Math.min(pageNumber - Math.floor(visibleCount / 2), hrefs.length - visibleCount),
    );

    return Array.from({ length: visibleCount }, (_, index) => {
      const pageIndex = start + index;
      return {
        href: hrefs[pageIndex],
        number: pageIndex + 1,
        current: pageIndex === pageNumber,
      };
    });
  });

  return {
    dir: {
      includes: "_includes",
      output: "_site",
    },
  };
};
