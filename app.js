// app.js

// 1. Restaurant Menu Data Structure
const MENU_DATA = {
  paneer: {
    title: "Paneer Tikka Shaslik",
    category: "Starter",
    client: "⭐⭐⭐⭐⭐ (Chef Specialty)",
    tech: ["Dairy (Lactose)", "Mustard", "Gluten Free"],
    desc: "Our gourmet house specialty. Fresh hand-crafted cottage cheese chunks marinated for 24 hours in thick spiced yogurt, garlic, ginger, and mustard oil, then slow-grilled in our clay tandoor oven alongside sweet bell peppers and red onions.",
    features: [
      "Tender house-made organic malai paneer chunks",
      "Smoky charcoal tandoor charred finish",
      "Served with traditional chilled mint and coriander yogurt dip",
      "Garnished with roasted cumin spices and fresh lemon squeeze"
    ],
    gradientClass: "dish-image",
    isImage: true,
    imageUrl: "assets/dish.jpg"
  },
  pizza: {
    title: "Hill 'N' High Special Pizza",
    category: "Mains",
    client: "⭐⭐⭐⭐⭐ (Popular Choice)",
    tech: ["Gluten", "Dairy (Mozzarella)"],
    desc: "A hand-stretched thin-crust artisan pizza baked at 400°C. Features our signature house-brewed tomato sauce, fresh sliced button mushrooms, bell peppers, sliced black olives, spicy jalapenos, and a generous melting layer of premium mozzarella.",
    features: [
      "Artisan slow-fermented sourdough pizza crust",
      "Rich sauce brewed from vine-ripened tomatoes",
      "Topped with fresh farm-sourced bell peppers and olives",
      "The perfect sharing size for families dining on the rooftop deck"
    ],
    gradientClass: "app-gradient",
    isImage: false,
    svgContent: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="placeholder-svg"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="2" x2="12" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line></svg>`
  },
  mocktail: {
    title: "Blue Mountain Fizz",
    category: "Drinks & Desserts",
    client: "⭐⭐⭐⭐ (Refreshing)",
    tech: ["Coconut Milk", "Vegan Friendly"],
    desc: "A subzero cooling mocktail designed to match our Snowhouse experience. Combines sweet blue curacao syrup, sparkling citrus soda, fresh lime pulp, and is topped with a smooth, cold float of creamy coconut milk foam.",
    features: [
      "Vibrant icy blue double-layer presentation",
      "Cooling citrus tang balanced with coconut creaminess",
      "Exclusively mixed by our rooftop mixologist",
      "Extremely refreshing on hot Prayagraj afternoons"
    ],
    gradientClass: "tool-gradient",
    isImage: false,
    svgContent: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="placeholder-svg"><path d="M12 2v20M5 5h14M12 12L5 5M12 12l7-7"/></svg>`
  },
  dal: {
    title: "Dal Makhani Bukhara",
    category: "Mains",
    client: "⭐⭐⭐⭐⭐ (Traditional)",
    tech: ["Dairy (Salted Butter & Cream)", "Gluten Free"],
    desc: "Our legendary, slow-cooked black lentils (Urad) and kidney beans. Simmered overnight for 16 hours on clay ovens with tomatoes, red chillies, and ginger, then finished with salted butter and heavy dairy cream.",
    features: [
      "Silky, creamy texture from traditional 16-hour slow cooking",
      "Rich smoky charcoal aroma and earthy finish",
      "Best paired with butter garlic naan or hot tandoori roti",
      "A 100% vegetarian comfort food classic"
    ],
    gradientClass: "css-gradient",
    isImage: false,
    svgContent: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="placeholder-svg"><path d="M12 3v18M3 12h18"/></svg>`
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initProjectsFilter();
  initProjectModals();
  initScrollAnimationsFallback();
  initReservationForm();
  initContactForm();
});

// 2. Color Scheme Theme Toggle (Light = Snowhouse Theme, Dark = Rooftop Theme)
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const isSystemDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

  const getActiveTheme = () => {
    return localStorage.getItem("color-scheme") || (isSystemDark() ? "dark" : "light");
  };

  const applyTheme = (theme, isSystemDefault = false) => {
    const metaTag = document.querySelector('meta[name="color-scheme"]');
    
    if (isSystemDefault) {
      localStorage.removeItem("color-scheme");
      metaTag.content = "light dark";
      document.documentElement.classList.remove("light", "dark");
    } else {
      localStorage.setItem("color-scheme", theme);
      metaTag.content = theme;
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(theme);
    }
  };

  toggleBtn.addEventListener("click", () => {
    const hasOverride = localStorage.getItem("color-scheme") !== null;

    if (!hasOverride) {
      const oppositeTheme = isSystemDark() ? "light" : "dark";
      applyTheme(oppositeTheme, false);
    } else {
      applyTheme(null, true);
    }
  });

  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    const hasOverride = localStorage.getItem("color-scheme") !== null;
    if (!hasOverride) {
      applyTheme(null, true);
    }
  });
}

// 3. Menu Filtration Logic (Starters, Mains, Drinks)
function initProjectsFilter() {
  const tabs = document.querySelectorAll(".filter-tab");
  const cards = document.querySelectorAll(".project-card");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const filterValue = tab.getAttribute("data-filter");

      cards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");

        if (filterValue === "all" || cardCategory === filterValue) {
          card.classList.remove("hidden");
          requestAnimationFrame(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0) scale(1)";
          });
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(15px) scale(0.96)";
          
          const onTransitionEnd = (e) => {
            if (e.propertyName === "opacity") {
              card.classList.add("hidden");
              card.removeEventListener("transitionend", onTransitionEnd);
            }
          };
          card.addEventListener("transitionend", onTransitionEnd);
        }
      });
    });
  });
}

// 4. Shared Native Dialog Modals Controller
function initProjectModals() {
  const dialog = document.getElementById("project-dialog");
  const closeBtn = document.getElementById("modal-close-btn");
  const cardBtns = document.querySelectorAll(".project-card .btn-card-action");

  if (!dialog || !closeBtn) return;

  const openModal = (projectId) => {
    const data = MENU_DATA[projectId];
    if (!data) return;

    // Populate modal text components
    document.getElementById("modal-project-title").textContent = data.title;
    document.getElementById("modal-project-desc").textContent = data.desc;
    document.getElementById("modal-project-category").textContent = data.category;
    document.getElementById("modal-project-client").textContent = data.client;

    // Dynamic Media Box
    const mediaBox = document.getElementById("modal-project-media");
    if (data.isImage) {
      mediaBox.className = "modal-media-box";
      mediaBox.innerHTML = `<img src="${data.imageUrl}" alt="${data.title}">`;
    } else {
      mediaBox.className = `modal-media-box ${data.gradientClass}`;
      mediaBox.innerHTML = data.svgContent;
    }

    // Dynamic Features (Ingredients) List
    const featuresList = document.getElementById("modal-project-features");
    featuresList.innerHTML = "";
    data.features.forEach(feat => {
      const li = document.createElement("li");
      li.textContent = feat;
      featuresList.appendChild(li);
    });

    // Dynamic Tech (Allergen) Tags
    const techBox = document.getElementById("modal-project-tech");
    techBox.innerHTML = "";
    data.tech.forEach(t => {
      const span = document.createElement("span");
      span.className = "skill-tag";
      span.textContent = t;
      techBox.appendChild(span);
    });

    dialog.showModal();
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    dialog.close();
    document.body.style.overflow = "";
  };

  cardBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".project-card");
      if (card) {
        const projectId = card.getAttribute("data-project-id");
        openModal(projectId);
      }
    });
  });

  closeBtn.addEventListener("click", closeModal);

  dialog.addEventListener("cancel", () => {
    document.body.style.overflow = "";
  });

  dialog.addEventListener("click", (e) => {
    const rect = dialog.getBoundingClientRect();
    const isInDialog = (
      rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX && e.clientX <= rect.left + rect.width
    );
    if (!isInDialog) {
      closeModal();
    }
  });
}

// 5. Scroll Animations Fallback Observer
function initScrollAnimationsFallback() {
  const supportsScrollTimeline = CSS.supports("animation-timeline", "scroll()");
  const supportsViewTimeline = CSS.supports("(animation-timeline: view()) and (animation-range: entry)");

  const progress = document.getElementById("progress");

  if (!supportsScrollTimeline && progress) {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      const pct = scrollHeight > 0 ? (scrolled / scrollHeight) : 0;
      progress.style.transform = `scaleX(${pct})`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
  } else if (progress) {
    progress.style.transform = "";
  }

  const revealElements = document.querySelectorAll(".scroll-reveal");

  if (!supportsViewTimeline && revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-active");
        } else {
          entry.target.classList.remove("reveal-active");
        }
      });
    }, {
      root: null,
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => {
      el.classList.add("reveal-init");
      observer.observe(el);
    });
  }
}

// 6. Table Reservation Ticket Simulator
function initReservationForm() {
  const form = document.getElementById("reserve-form");
  const statusAlert = document.getElementById("reserve-status");

  if (!form) return;

  // Set min date to today
  const dateInput = document.getElementById("reserve-date");
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    statusAlert.className = "form-status-alert hidden";
    statusAlert.textContent = "";

    // Validation
    let isValid = true;
    const inputs = form.querySelectorAll(".form-input");

    inputs.forEach(input => {
      if (!input.checkValidity()) {
        isValid = false;
        input.dispatchEvent(new Event("blur"));
      }
    });

    // Indian Phone Check
    const phoneInput = document.getElementById("reserve-phone");
    const phonePattern = /^[6-9]\d{9}$/;
    if (phoneInput && !phonePattern.test(phoneInput.value)) {
      isValid = false;
      phoneInput.setCustomValidity("Please enter a valid 10-digit mobile number starting with 6-9.");
      phoneInput.dispatchEvent(new Event("blur"));
    } else if (phoneInput) {
      phoneInput.setCustomValidity("");
    }

    if (!isValid) {
      statusAlert.classList.remove("hidden");
      statusAlert.classList.add("error");
      statusAlert.textContent = "Please correct the highlighted booking errors above.";
      return;
    }

    const submitBtn = form.querySelector(".btn-submit");
    const btnSpan = submitBtn.querySelector("span");
    const originalText = btnSpan.textContent;

    // Loading State
    submitBtn.disabled = true;
    btnSpan.textContent = "Checking Table Availability...";
    submitBtn.style.opacity = "0.7";

    setTimeout(() => {
      submitBtn.disabled = false;
      btnSpan.textContent = originalText;
      submitBtn.style.opacity = "";

      // Generate Table Ticket
      const ticketId = "HH-" + Math.floor(10000 + Math.random() * 90000);
      const name = document.getElementById("reserve-name").value;
      const guests = document.getElementById("reserve-guests").value;
      const area = document.getElementById("reserve-area").value;
      const date = document.getElementById("reserve-date").value;
      const time = document.getElementById("reserve-time").value;

      statusAlert.classList.remove("hidden");
      statusAlert.classList.add("success");
      
      statusAlert.innerHTML = `
        <strong>Table Reserved Successfully!</strong><br>
        • Guest Name: ${name}<br>
        • Seating: ${area} (${guests})<br>
        • Date & Slot: ${date} at ${time}<br>
        • <strong>Booking ID: ${ticketId}</strong><br>
        We look forward to hosting you! A confirmation SMS has been sent.
      `;

      form.reset();

      // Clear float labels
      inputs.forEach(input => {
        input.blur();
      });

    }, 1800);
  });
}

// 7. General Enquiry Form Controller
function initContactForm() {
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    formStatus.className = "form-status-alert hidden";
    formStatus.textContent = "";

    let isValid = true;
    const inputs = form.querySelectorAll(".form-input, .form-textarea");

    inputs.forEach(input => {
      if (!input.checkValidity()) {
        isValid = false;
        input.dispatchEvent(new Event("blur"));
      }
    });

    if (!isValid) {
      formStatus.classList.remove("hidden");
      formStatus.classList.add("error");
      formStatus.textContent = "Please correct the highlighted errors before submitting.";
      return;
    }

    const submitBtn = form.querySelector(".btn-submit");
    const btnSpan = submitBtn.querySelector("span");
    const originalText = btnSpan.textContent;

    submitBtn.disabled = true;
    btnSpan.textContent = "Sending Enquiry...";
    submitBtn.style.opacity = "0.7";

    setTimeout(() => {
      submitBtn.disabled = false;
      btnSpan.textContent = originalText;
      submitBtn.style.opacity = "";

      formStatus.classList.remove("hidden");
      formStatus.classList.add("success");
      formStatus.textContent = `Thank you, ${document.getElementById("form-name").value}! Your banquet/corporate query has been logged. Our booking manager will contact you shortly.`;

      form.reset();
      
      inputs.forEach(input => {
        input.blur();
      });

      setTimeout(() => {
        formStatus.classList.add("hidden");
        formStatus.classList.remove("success");
        formStatus.textContent = "";
      }, 8000);

    }, 1500);
  });
}
