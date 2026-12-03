// =========================================================
// RECLAIM - main.js
// Code shared by every page. Each job is a small function,
// and the functions are started at the bottom of the file.
//
// IMPORTANT: this is a frontend prototype. Nothing is sent to a
// server. Favourites are saved in the browser (localStorage) only.
// =========================================================


// ---------- 1. Toast messages ----------
// Shows a small message in the bottom-right corner for 3 seconds.
// Usage: showToast("Added to wishlist");
function showToast(message, title) {
  // Find the toast area, or create it the first time
  let toastStack = document.querySelector(".toast-stack");
  if (!toastStack) {
    toastStack = document.createElement("div");
    toastStack.className = "toast-stack";
    toastStack.setAttribute("aria-live", "polite");
    document.body.appendChild(toastStack);
  }

  // Build the toast
  const toast = document.createElement("div");
  toast.className = "reclaim-toast";
  toast.innerHTML =
    '<i class="bi bi-check-circle-fill"></i>' +
    "<div><strong></strong><span></span></div>";
  toast.querySelector("strong").textContent = title || "Prototype action";
  toast.querySelector("span").textContent = message;
  toastStack.appendChild(toast);

  // Fade out after 3 seconds, then remove it from the page
  setTimeout(function () {
    toast.classList.add("hide");
    setTimeout(function () { toast.remove(); }, 250);
  }, 3000);
}


// ---------- 2. Favourites ----------
// The ids of favourite items are kept in a list in localStorage,
// so the hearts stay filled when you move between pages.
const FAVOURITES_KEY = "reclaimFavourites";

function getFavourites() {
  try {
    const savedText = localStorage.getItem(FAVOURITES_KEY);
    return savedText ? JSON.parse(savedText) : [];
  } catch (error) {
    return [];   // localStorage can be blocked in some browsers
  }
}

function saveFavourites(favouriteIds) {
  try {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favouriteIds));
  } catch (error) {
    // nothing to do, the heart still changes on screen
  }
}

// Make a heart button look filled or empty
function showHeartState(button, isFavourite) {
  button.classList.toggle("active", isFavourite);
  button.setAttribute("aria-pressed", isFavourite);
  button.querySelector("i").className = isFavourite ? "bi bi-heart-fill" : "bi bi-heart";
}

function setupFavouriteButtons() {
  const favouriteIds = getFavourites();
  const buttons = document.querySelectorAll(".fav-btn");

  buttons.forEach(function (button) {
    const itemId = button.dataset.itemId;

    // Show the saved state when the page loads
    showHeartState(button, favouriteIds.includes(itemId));

    // Toggle when clicked
    button.addEventListener("click", function () {
      const currentList = getFavourites();
      const alreadySaved = currentList.includes(itemId);

      if (alreadySaved) {
        saveFavourites(currentList.filter(function (id) { return id !== itemId; }));
        showToast("Removed from your wishlist.");
      } else {
        currentList.push(itemId);
        saveFavourites(currentList);
        showToast("Saved to your wishlist.");
      }
      showHeartState(button, !alreadySaved);
    });
  });
}


// ---------- 3. Highlight the current page in the navigation ----------
function highlightCurrentNavLink() {
  // Example: "/reclaim/explore.html" becomes "explore.html"
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".site-nav .nav-link").forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}


// ---------- 4. Navigation shadow after scrolling ----------
function setupNavShadow() {
  const nav = document.querySelector(".site-nav");
  if (!nav) return;

  window.addEventListener("scroll", function () {
    nav.classList.toggle("scrolled", window.scrollY > 10);
  });
}


// ---------- 5. Counting numbers (impact section) ----------
// Elements with data-count="12480" count up from 0 when they scroll into view.
function countUp(element) {
  const finalNumber = Number(element.dataset.count);
  const duration = 1400;          // milliseconds
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const currentNumber = Math.round(finalNumber * progress);
    element.textContent = currentNumber.toLocaleString("en-IN");
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function setupCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (counters.length === 0) return;

  // Skip the animation for people who prefer reduced motion
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);   // count only once
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(function (counter) { observer.observe(counter); });
}


// ---------- 6. AI description demo (homepage) ----------
// These descriptions are written in advance. A real AI model is
// connected in a later phase, so this only SIMULATES the result.
const sampleDescriptions = [
  "Mustard yellow velvet armchair with solid wooden legs. Deep seat and a tufted back, very comfortable. Light wear on the left arm. From a smoke-free home.",
  "Retro-style lounge chair in a warm mustard fabric. Sturdy frame, firm cushion and no tears. Would suit a reading corner or a small living room.",
  "Compact mustard armchair, used for two years. The cushion still holds its shape and the legs have a few small marks. Collection only."
];

function setupAiDemo() {
  const button = document.getElementById("aiRewriteBtn");
  const descriptionBox = document.getElementById("aiDescription");
  if (!button || !descriptionBox) return;

  let currentIndex = 0;

  button.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % sampleDescriptions.length;

    // Fade out, swap the text, fade back in
    descriptionBox.classList.add("fading");
    setTimeout(function () {
      descriptionBox.textContent = sampleDescriptions[currentIndex];
      descriptionBox.classList.remove("fading");
    }, 250);

    showToast("Sample text only. Real AI writing comes with the backend.", "Simulated AI");
  });
}


// ---------- 7. Footer year ----------
function setFooterYear() {
  const yearElement = document.getElementById("year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();
}


// ---------- Start everything when the page is ready ----------
document.addEventListener("DOMContentLoaded", function () {
  highlightCurrentNavLink();
  setupNavShadow();
  setupFavouriteButtons();
  setupCounters();
  setupAiDemo();
  setFooterYear();
});
