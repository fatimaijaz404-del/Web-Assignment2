// src/pages/blog/blog.js
// -----------------------------------------------------------------------
// Journal CRUD App
//
// CRUD:        create, read (map), update (modal), delete (filter)
// Filters (5): search text, category, featured-only, min read time, sort
// Array methods used: filter, map, sort, reduce, includes, find, every, some
// String methods used: trim, toLowerCase, includes, slice, split, join,
//                       replace, toUpperCase, charAt, padStart, startsWith
// Object methods used: Object.entries, Object.keys, Object.values,
//                       spread {...obj}, delete operator
// -----------------------------------------------------------------------

import { initialPosts, CATEGORIES } from "../../database/blogData.js";

const STORAGE_KEY = "pinknest-blog-posts";

const els = {
  grid: document.getElementById("posts-grid"),
  emptyState: document.getElementById("empty-state"),
  resultsCount: document.getElementById("results-count"),
  statTotalPosts: document.getElementById("stat-total-posts"),
  statTotalViews: document.getElementById("stat-total-views"),
  statFeatured: document.getElementById("stat-featured-title"),
  statAvgRead: document.getElementById("stat-avg-read"),

  searchInput: document.getElementById("search-input"),
  categorySelect: document.getElementById("category-filter"),
  featuredCheckbox: document.getElementById("featured-filter"),
  minReadSelect: document.getElementById("min-read-filter"),
  sortSelect: document.getElementById("sort-filter"),
  resetFiltersBtn: document.getElementById("reset-filters"),

  addPostBtn: document.getElementById("add-post-btn"),
  postModal: document.getElementById("post-modal"),
  postForm: document.getElementById("post-form"),
  modalTitle: document.getElementById("modal-title"),
  cancelModalBtn: document.getElementById("cancel-modal"),
  formError: document.getElementById("form-error"),

  detailsModal: document.getElementById("details-modal"),
  detailsBody: document.getElementById("details-body"),
  closeDetailsBtn: document.getElementById("close-details"),
};

// ----------------------------- State ------------------------------------

const state = {
  posts: [],
  filters: {
    search: "",
    category: "All",
    featuredOnly: false,
    minReadTime: 0,
    sortBy: "newest",
  },
  editingId: null, // null => creating a new post
};

// --------------------------- Persistence ---------------------------------

const loadPosts = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [...initialPosts];
};

const savePosts = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.posts));
};

// ----------------------- String-method helpers ---------------------------

// trim() + replace() -> collapse extra whitespace from user input
const cleanText = (text) => text.trim().replace(/\s+/g, " ");

// split() + map() + charAt() + join() + toUpperCase() -> "Sara Malik" => "SM"
const getInitials = (name) =>
  name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

// slice() + trim() -> shorten a long excerpt for the card view
const shortenText = (text, maxLength = 100) =>
  text.length > maxLength ? `${text.slice(0, maxLength).trim()}...` : text;

// padStart() -> "4" => "04 min read"
const formatReadTime = (minutes) => `${String(minutes).padStart(2, "0")} min read`;

// startsWith() -> guard against broken/missing image URLs
const safeImage = (url) =>
  typeof url === "string" && url.startsWith("http")
    ? url
    : "https://placehold.co/480x300/fbcfe8/831843?text=PinkNest";

// repeat() -> turn a 0-5 popularity score into "★★★☆☆"
const popularityStars = (views) => {
  const score = Math.min(5, Math.max(1, Math.round(views / 200)));
  return "★".repeat(score) + "☆".repeat(5 - score);
};

// ------------------------------ CRUD --------------------------------------

// CREATE: build a new post object and push it into the array
const createPost = (data) => {
  const draft = {
    id: Date.now(),
    ...data,
    views: 0,
    date: new Date().toISOString().slice(0, 10), // slice() -> "YYYY-MM-DD"
    _temp: true, // temporary flag, removed below
  };

  delete draft._temp; // demonstrate the `delete` operator on an object

  state.posts.push(draft); // Array.push -> Create
  savePosts();
  renderAll();
};

// UPDATE: merge changes into the matching post using spread + map
const updatePost = (id, changes) => {
  state.posts = state.posts.map((post) =>
    post.id === id ? { ...post, ...changes } : post
  );
  savePosts();
  renderAll();
};

// DELETE: remove a post using filter
const deletePost = (id) => {
  state.posts = state.posts.filter((post) => post.id !== id);
  savePosts();
  renderAll();
};

// READ + FILTER + SORT (the "5 filters")
const getVisiblePosts = () => {
  const { search, category, featuredOnly, minReadTime, sortBy } = state.filters;
  const term = search.trim().toLowerCase(); // trim + toLowerCase

  let result = state.posts.filter((post) => {
    const haystack = `${post.title} ${post.author}`.toLowerCase();
    const matchesSearch = term === "" || haystack.includes(term); // 1) search filter
    const matchesCategory = category === "All" || post.category === category; // 2) category filter
    const matchesFeatured = !featuredOnly || post.featured === true; // 3) featured-only filter
    const matchesReadTime = post.readTime >= minReadTime; // 4) reading-time filter
    return matchesSearch && matchesCategory && matchesFeatured && matchesReadTime;
  });

  // 5) sort filter
  result = [...result].sort((a, b) => {
    switch (sortBy) {
      case "oldest":
        return new Date(a.date) - new Date(b.date);
      case "popular":
        return b.views - a.views;
      case "title":
        return a.title.localeCompare(b.title);
      default: // "newest"
        return new Date(b.date) - new Date(a.date);
    }
  });

  return result;
};

// ------------------------------ Stats --------------------------------------

const renderStats = () => {
  const totalViews = state.posts.reduce((sum, post) => sum + post.views, 0); // reduce
  const featuredPost = state.posts.find((post) => post.featured); // find
  const allHaveAuthors = state.posts.every((post) => post.author.trim().length > 0); // every
  const hasViral = state.posts.some((post) => post.views > 700); // some
  const avgRead =
    state.posts.length === 0
      ? 0
      : Math.round(
          state.posts.reduce((sum, post) => sum + post.readTime, 0) / state.posts.length
        );

  els.statTotalPosts.textContent = state.posts.length;
  els.statTotalViews.textContent = totalViews.toLocaleString();
  els.statFeatured.textContent = featuredPost ? shortenText(featuredPost.title, 28) : "—";
  els.statAvgRead.textContent = `${avgRead} min`;

  // every / some / includes are used to compute a tiny "health" badge
  const healthBadge = document.getElementById("data-health");
  if (healthBadge) {
    const categoryNamesAreValid = state.posts.every((post) =>
      CATEGORIES.includes(post.category) // Array.includes
    );
    healthBadge.textContent =
      allHaveAuthors && categoryNamesAreValid
        ? hasViral
          ? "All posts look great ✨ (1 viral post!)"
          : "All posts look great ✨"
        : "Some posts are missing details ⚠️";
  }
};

// ----------------------------- Rendering -----------------------------------

const renderCategoryOptions = () => {
  const options = ["All", ...CATEGORIES] // spread to copy + prepend "All"
    .map((cat) => `<option value="${cat}">${cat}</option>`)
    .join("");
  els.categorySelect.innerHTML = options;
};

const createCardHTML = (post) => {
  const cleanTitle = cleanText(post.title);
  const initials = getInitials(post.author);
  const excerpt = shortenText(post.excerpt, 100);
  const readTimeLabel = formatReadTime(post.readTime);
  const categoryBadge = post.category.toUpperCase(); // toUpperCase
  const stars = popularityStars(post.views);

  return `
    <article class="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-pink-100 dark:border-gray-700 overflow-hidden flex flex-col transition-colors duration-300">
      <img src="${safeImage(post.image)}" alt="${cleanTitle}" class="w-full h-40 object-cover">
      <div class="p-4 flex flex-col flex-1">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-bold tracking-wide text-pink-600 dark:text-pink-300 bg-pink-50 dark:bg-gray-700 px-2 py-1 rounded-full">${categoryBadge}</span>
          ${post.featured ? '<span class="text-xs font-semibold text-amber-500" title="Featured post">★ Featured</span>' : ""}
        </div>
        <h3 class="font-bold text-lg text-pink-800 dark:text-pink-200 mb-1" style="font-family:'Poppins',sans-serif;">${cleanTitle}</h3>
        <p class="text-sm text-gray-500 dark:text-gray-400 mb-3 flex-1">${excerpt}</p>

        <div class="flex items-center gap-2 mb-3 text-xs text-gray-500 dark:text-gray-400">
          <span class="flex items-center justify-center w-7 h-7 rounded-full bg-pink-200 dark:bg-pink-700 text-pink-800 dark:text-pink-100 font-bold">${initials}</span>
          <div>
            <p class="font-medium text-gray-700 dark:text-gray-200">${post.author}</p>
            <p>${post.date} • ${readTimeLabel}</p>
          </div>
          <span class="ml-auto" title="${post.views} views">${stars}</span>
        </div>

        <div class="flex gap-2 mt-auto">
          <button data-action="details" data-id="${post.id}" class="flex-1 text-xs font-medium text-pink-700 dark:text-pink-200 border border-pink-200 dark:border-gray-600 rounded-lg px-2 py-1.5 hover:bg-pink-50 dark:hover:bg-gray-700">Details</button>
          <button data-action="edit" data-id="${post.id}" class="flex-1 text-xs font-medium text-white bg-pink-500 hover:bg-pink-600 rounded-lg px-2 py-1.5">Edit</button>
          <button data-action="delete" data-id="${post.id}" class="flex-1 text-xs font-medium text-white bg-rose-500 hover:bg-rose-600 rounded-lg px-2 py-1.5">Delete</button>
        </div>
      </div>
    </article>
  `;
};

const renderPosts = () => {
  const visible = getVisiblePosts();

  els.resultsCount.textContent = `${visible.length} of ${state.posts.length} posts`;

  if (visible.length === 0) {
    els.grid.innerHTML = "";
    els.emptyState.classList.remove("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");
  els.grid.innerHTML = visible.map(createCardHTML).join(""); // map + join
};

const renderAll = () => {
  renderPosts();
  renderStats();
};

// ------------------------------ Modal ---------------------------------------

const openModalForCreate = () => {
  state.editingId = null;
  els.modalTitle.textContent = "Add New Post";
  els.postForm.reset();
  els.formError.classList.add("hidden");
  els.postModal.classList.remove("hidden");
};

const openModalForEdit = (id) => {
  const post = state.posts.find((p) => p.id === id);
  if (!post) return;

  state.editingId = id;
  els.modalTitle.textContent = "Edit Post";
  els.formError.classList.add("hidden");

  // Object.entries -> populate matching form fields automatically
  Object.entries(post).forEach(([key, value]) => {
    const field = els.postForm.elements.namedItem(key);
    if (!field) return;
    if (field.type === "checkbox") {
      field.checked = Boolean(value);
    } else {
      field.value = value;
    }
  });

  els.postModal.classList.remove("hidden");
};

const closeModal = () => els.postModal.classList.add("hidden");

const openDetailsModal = (id) => {
  const post = state.posts.find((p) => p.id === id);
  if (!post) return;

  // Object.keys / Object.values / Object.entries -> render every field
  const rows = Object.entries(post)
    .map(([key, value]) => {
      // turn "readTime" into "Read Time" for a friendly label
      const label = key
        .replace(/([A-Z])/g, " $1") // split camelCase
        .replace(/^./, (c) => c.toUpperCase()); // capitalise first letter
      return `<tr class="border-b border-pink-50 dark:border-gray-700">
                <td class="py-1 pr-4 font-semibold text-pink-700 dark:text-pink-300 align-top">${label}</td>
                <td class="py-1 text-gray-600 dark:text-gray-300 break-words">${String(value)}</td>
              </tr>`;
    })
    .join("");

  els.detailsBody.innerHTML = `
    <p class="text-xs text-gray-400 dark:text-gray-500 mb-2">
      Showing all ${Object.keys(post).length} fields via Object.entries()
    </p>
    <table class="w-full text-sm">${rows}</table>
  `;
  els.detailsModal.classList.remove("hidden");
};

const closeDetailsModal = () => els.detailsModal.classList.add("hidden");

// ------------------------------ Form ------------------------------------------

const handleFormSubmit = (event) => {
  event.preventDefault();

  const formData = new FormData(els.postForm);

  const data = {
    title: cleanText(formData.get("title") || ""),
    author: cleanText(formData.get("author") || ""),
    category: formData.get("category"),
    excerpt: cleanText(formData.get("excerpt") || ""),
    content: cleanText(formData.get("content") || ""),
    image: cleanText(formData.get("image") || ""),
    readTime: Number(formData.get("readTime")) || 1,
    featured: formData.get("featured") === "on",
  };

  // Validation using every() + string methods
  const requiredFields = [data.title, data.author, data.excerpt, data.content];
  const isValid = requiredFields.every((field) => field.length > 0);

  if (!isValid) {
    els.formError.textContent = "Please fill in title, author, excerpt and content.";
    els.formError.classList.remove("hidden");
    return;
  }

  if (state.editingId === null) {
    createPost(data);
  } else {
    updatePost(state.editingId, data);
  }

  closeModal();
};

// ------------------------------ Events -----------------------------------------

const handleGridClick = (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "edit") openModalForEdit(id);
  if (action === "details") openDetailsModal(id);
  if (action === "delete") {
    if (confirm("Delete this post? This cannot be undone.")) {
      deletePost(id);
    }
  }
};

const resetFilters = () => {
  state.filters = {
    search: "",
    category: "All",
    featuredOnly: false,
    minReadTime: 0,
    sortBy: "newest",
  };
  els.searchInput.value = "";
  els.categorySelect.value = "All";
  els.featuredCheckbox.checked = false;
  els.minReadSelect.value = "0";
  els.sortSelect.value = "newest";
  renderPosts();
};

const bindEvents = () => {
  els.searchInput.addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    renderPosts();
  });

  els.categorySelect.addEventListener("change", (e) => {
    state.filters.category = e.target.value;
    renderPosts();
  });

  els.featuredCheckbox.addEventListener("change", (e) => {
    state.filters.featuredOnly = e.target.checked;
    renderPosts();
  });

  els.minReadSelect.addEventListener("change", (e) => {
    state.filters.minReadTime = Number(e.target.value);
    renderPosts();
  });

  els.sortSelect.addEventListener("change", (e) => {
    state.filters.sortBy = e.target.value;
    renderPosts();
  });

  els.resetFiltersBtn.addEventListener("click", resetFilters);

  els.addPostBtn.addEventListener("click", openModalForCreate);
  els.cancelModalBtn.addEventListener("click", closeModal);
  els.postForm.addEventListener("submit", handleFormSubmit);

  els.closeDetailsBtn.addEventListener("click", closeDetailsModal);

  els.grid.addEventListener("click", handleGridClick);
};

// ------------------------------- Init ---------------------------------------

const init = () => {
  state.posts = loadPosts();
  renderCategoryOptions();
  bindEvents();
  renderAll();
};

document.addEventListener("DOMContentLoaded", init);
