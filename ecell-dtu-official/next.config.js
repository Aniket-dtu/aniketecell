/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "img.etimg.com",
      "assets.vogue.com",
      "m.media-amazon.com",
      "upload.wikimedia.org",
      "user-images.githubusercontent.com",
      "images.pexels.com",
      "cdn.tailgrids.com",
      "rairaksa.github.io",
      "cdn.pixabay.com",
      "i.postimg.cc"
    ],
  },
};

module.exports = nextConfig