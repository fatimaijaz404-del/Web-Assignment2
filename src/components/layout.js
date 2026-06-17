// src/components/layout.js
// Builds the Navbar and Footer once, and injects them into every page so
// they stay perfectly consistent. Each page only needs:
//   <header id="site-navbar"></header>  ... <footer id="site-footer"></footer>
// and a `data-page="home"` attribute on <body> for active-link highlighting.

const NAV_LINKS = [
  { page: "home", label: "Home", href: "index.html" },
  { page: "about", label: "About", href: "about.html" },
  { page: "blog", label: "Journal", href: "blog.html" },
  { page: "contact", label: "Contact", href: "contact.html" },
];

const linkClasses = (isActive) =>
  isActive
    ? "block py-2 pr-4 pl-3 text-white rounded bg-pink-600 lg:bg-transparent lg:text-pink-700 dark:lg:text-pink-300 lg:p-0 font-semibold"
    : "block py-2 pr-4 pl-3 text-gray-700 dark:text-gray-200 border-b border-gray-100 dark:border-gray-700 hover:bg-pink-50 dark:hover:bg-gray-800 lg:hover:bg-transparent lg:border-0 lg:hover:text-pink-700 dark:lg:hover:text-pink-300 lg:p-0";

const renderNavLinks = (currentPage) =>
  NAV_LINKS.map(
    (link) =>
      `<li><a href="${link.href}" class="${linkClasses(
        link.page === currentPage
      )}">${link.label}</a></li>`
  ).join("");

const renderNavbar = (currentPage) => {
  const nav = document.getElementById("site-navbar");
  if (!nav) return;

  nav.innerHTML = `
    <nav class="bg-white dark:bg-gray-900 border-b border-pink-200 dark:border-gray-800 px-4 py-2.5 fixed w-full z-50 top-0 left-0 transition-colors duration-300">
      <div class="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
        <a href="index.html" class="flex items-center">
          <span class="self-center text-2xl font-semibold whitespace-nowrap text-pink-600 dark:text-pink-300" style="font-family:'Poppins',sans-serif;">🐙 PinkNest</span>
        </a>

        <div class="flex items-center lg:order-2 gap-2">
          <button id="theme-toggle" onclick="toggleTheme()" type="button"
            class="flex items-center gap-1 text-pink-700 dark:text-pink-200 border border-pink-200 dark:border-gray-700 hover:bg-pink-50 dark:hover:bg-gray-800 rounded-lg text-sm px-3 py-2 transition-colors duration-300"
            aria-label="Toggle dark and light theme">
            <span id="theme-icon">🌙</span>
            <span id="theme-label" class="hidden sm:inline">Light</span>
          </button>

          <a href="signin.html" class="text-pink-800 dark:text-pink-200 hover:bg-pink-100 dark:hover:bg-gray-800 font-medium rounded-lg text-sm px-4 py-2 lg:px-5 lg:py-2.5">Log in</a>
          <a href="signup.html" class="text-white bg-pink-600 hover:bg-pink-700 font-medium rounded-lg text-sm px-4 py-2 lg:px-5 lg:py-2.5">Sign up</a>

          <button data-collapse-toggle="mobile-menu" type="button"
            class="inline-flex items-center p-2 ml-1 text-sm text-gray-500 dark:text-gray-300 rounded-lg lg:hidden hover:bg-gray-100 dark:hover:bg-gray-800">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path></svg>
          </button>
        </div>

        <div class="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1" id="mobile-menu">
          <ul class="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
            ${renderNavLinks(currentPage)}
          </ul>
        </div>
      </div>
    </nav>
  `;
};

const renderFooter = () => {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  const year = new Date().getFullYear();

  footer.innerHTML = `
    <footer class="bg-white dark:bg-gray-900 border-t border-pink-100 dark:border-gray-800 mt-12 transition-colors duration-300">
      <div class="w-full max-w-screen-xl mx-auto p-4 md:py-8">
        <div class="sm:flex sm:items-center sm:justify-between">
          <a href="index.html" class="flex items-center mb-4 sm:mb-0">
            <span class="text-pink-600 dark:text-pink-300 font-bold text-lg" style="font-family:'Poppins',sans-serif;">🐙 PinkNest</span>
            <span class="ml-2 text-sm text-gray-400 dark:text-gray-500">© ${year}</span>
          </a>
          <ul class="flex flex-wrap items-center gap-4 text-sm font-medium text-gray-500 dark:text-gray-400">
            <li><a href="index.html" class="hover:underline hover:text-pink-600 dark:hover:text-pink-300">Home</a></li>
            <li><a href="about.html" class="hover:underline hover:text-pink-600 dark:hover:text-pink-300">About</a></li>
            <li><a href="blog.html" class="hover:underline hover:text-pink-600 dark:hover:text-pink-300">Journal</a></li>
            <li><a href="contact.html" class="hover:underline hover:text-pink-600 dark:hover:text-pink-300">Contact</a></li>
            <li><a href="signin.html" class="hover:underline hover:text-pink-600 dark:hover:text-pink-300">Sign In</a></li>
            <li><a href="signup.html" class="hover:underline hover:text-pink-600 dark:hover:text-pink-300">Sign Up</a></li>
          </ul>
        </div>
        <p class="mt-4 text-xs text-center text-gray-400 dark:text-gray-500 sm:text-left">
          Handmade-with-love pastel accessories &amp; weekly journal, brought to you by Inky the Octopus.
        </p>
      </div>
    </footer>
  `;
};

export const renderLayout = () => {
  const currentPage = document.body.dataset.page || "home";
  renderNavbar(currentPage);
  renderFooter();
};

document.addEventListener("DOMContentLoaded", renderLayout);
