(function () {
  "use strict";

  let activeHomeCategory = "All";
  let activeAllCategory = "All";
  let currentPreviewCake = null;

  // Helper: Format INR price
  function formatINR(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  // Helper: Convert relative image path to absolute URL when hosted
  function getAbsoluteImageUrl(imgPath) {
    if (!imgPath) return "";
    if (imgPath.startsWith("http://") || imgPath.startsWith("https://")) {
      return imgPath;
    }
    return new URL(imgPath, window.location.href).href;
  }

  // Reusable WhatsApp Enquiry Function
  function openWhatsAppEnquiry(messageText) {
    const encoded = encodeURIComponent(messageText);
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function enquireForCake(cake) {
    const imageUrl = getAbsoluteImageUrl(cake.image);
    const message =
      `Hello ${SITE_CONFIG.brandName}!\n` +
      `I am interested in ordering the following cake.\n\n` +
      `Cake Name: ${cake.name}\n` +
      `Price: ${formatINR(cake.price)} onwards\n` +
      `Weight: ${cake.weight}\n` +
      `Cake Image: ${imageUrl}\n\n` +
      `Please share availability and ordering details.`;
    openWhatsAppEnquiry(message);
  }

  function enquireGeneral() {
    const message =
      `Hello ${SITE_CONFIG.brandName}!\n` +
      `I would like to enquire about your handcrafted cakes and availability.`;
    openWhatsAppEnquiry(message);
  }

  function enquirePromo(title, imagePath) {
    const imageUrl = getAbsoluteImageUrl(imagePath);
    const message =
      `Hello ${SITE_CONFIG.brandName}!\n` +
      `I would like to enquire about your ${title} collection.\n` +
      `Reference Image: ${imageUrl}\n\n` +
      `Please share available options and pricing.`;
    openWhatsAppEnquiry(message);
  }

  function enquireOffer() {
    const offer = SITE_CONFIG.promotionalOffer;
    const message =
      `Hello ${SITE_CONFIG.brandName}!\n` +
      `I would like to claim the ${offer.percentage} Off pre-booking offer (Coupon Code: ${offer.couponCode}).\n` +
      `Please share cake options and booking details.`;
    openWhatsAppEnquiry(message);
  }

  // Hero Slider Banner Logic
  function initHeroSlider() {
    const slider = document.getElementById("heroSlider");
    if (!slider) return;

    const slides = slider.querySelectorAll(".pp_slide");
    const dots = slider.querySelectorAll(".pp_slider_dot");
    const prevBtn = document.getElementById("sliderPrev");
    const nextBtn = document.getElementById("sliderNext");

    let currentIndex = 0;
    let autoPlayTimer = null;

    function goToSlide(index) {
      currentIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle("pp_slide_active", i === currentIndex);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle("pp_slider_dot_active", i === currentIndex);
      });
    }

    function startAutoPlay() {
      stopAutoPlay();
      autoPlayTimer = setInterval(() => {
        goToSlide(currentIndex + 1);
      }, 5000);
    }

    function stopAutoPlay() {
      if (autoPlayTimer) clearInterval(autoPlayTimer);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goToSlide(currentIndex - 1);
        startAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goToSlide(currentIndex + 1);
        startAutoPlay();
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goToSlide(Number(dot.dataset.slide));
        startAutoPlay();
      });
    });

    slider.addEventListener("mouseenter", stopAutoPlay);
    slider.addEventListener("mouseleave", startAutoPlay);

    // Touch swipe support for mobile
    let touchStartX = 0;
    slider.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        goToSlide(diff < 0 ? currentIndex + 1 : currentIndex - 1);
        startAutoPlay();
      }
    }, { passive: true });

    startAutoPlay();
  }

  // Cake Preview Modal
  function openCakePreview(cake) {
    const modal = document.getElementById("cakePreviewModal");
    if (!modal) return;

    currentPreviewCake = cake;
    document.getElementById("previewImg").src = cake.image;
    document.getElementById("previewImg").alt = cake.name;
    document.getElementById("previewCategory").textContent = cake.category;
    document.getElementById("previewTitle").textContent = cake.name;
    document.getElementById("previewDesc").textContent = cake.description || "";
    document.getElementById("previewPrice").innerHTML =
      `${formatINR(cake.price)} <span class="pp_card_price_sub">onwards</span>`;

    const metaEl = document.getElementById("previewMeta");
    metaEl.innerHTML = `
      <span class="pp_meta_chip">${cake.weight}</span>
      ${cake.dietary ? `<span class="pp_meta_chip">${cake.dietary}</span>` : ""}
    `;

    modal.classList.add("pp_modal_open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeCakePreview() {
    const modal = document.getElementById("cakePreviewModal");
    if (!modal) return;
    modal.classList.remove("pp_modal_open");
    modal.setAttribute("aria-hidden", "true");
    currentPreviewCake = null;
  }

  function initPreviewModal() {
    const modal = document.getElementById("cakePreviewModal");
    const closeBtn = document.getElementById("previewCloseBtn");
    const waBtn = document.getElementById("previewWhatsAppBtn");

    if (closeBtn) closeBtn.addEventListener("click", closeCakePreview);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeCakePreview();
      });
    }
    if (waBtn) {
      waBtn.addEventListener("click", () => {
        if (currentPreviewCake) enquireForCake(currentPreviewCake);
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && modal.classList.contains("pp_modal_open")) {
        closeCakePreview();
      }
    });
  }

  // Populate Business & Offer Details from SITE_CONFIG
  function hydrateSiteConfig() {
    const contactWhatsappDisplay = document.getElementById("contactWhatsappDisplay");
    const contactPhoneDisplay = document.getElementById("contactPhoneDisplay");
    const contactHoursDisplay = document.getElementById("contactHoursDisplay");
    const contactAddressDisplay = document.getElementById("contactAddressDisplay");
    const contactMapsLink = document.getElementById("contactMapsLink");
    const contactFacebookLink = document.getElementById("contactFacebookLink");

    const footerPhone = document.getElementById("footerPhone");
    const footerHours = document.getElementById("footerHours");
    const footerAddress = document.getElementById("footerAddress");
    const footerFacebookLink = document.getElementById("footerFacebookLink");
    const footerMapsLink = document.getElementById("footerMapsLink");
    const copyrightYear = document.getElementById("copyrightYear");

    if (contactWhatsappDisplay) contactWhatsappDisplay.textContent = SITE_CONFIG.contactNumber;
    if (contactPhoneDisplay) contactPhoneDisplay.textContent = SITE_CONFIG.contactNumber;
    if (contactHoursDisplay) contactHoursDisplay.textContent = SITE_CONFIG.businessHours;
    if (contactAddressDisplay) contactAddressDisplay.textContent = SITE_CONFIG.address;
    if (contactMapsLink) contactMapsLink.href = SITE_CONFIG.googleMapsUrl;
    if (contactFacebookLink) contactFacebookLink.href = SITE_CONFIG.facebookUrl;

    if (footerPhone) footerPhone.textContent = SITE_CONFIG.contactNumber;
    if (footerHours) footerHours.textContent = SITE_CONFIG.businessHours;
    if (footerAddress) footerAddress.textContent = SITE_CONFIG.address;
    if (footerFacebookLink) footerFacebookLink.href = SITE_CONFIG.facebookUrl;
    if (footerMapsLink) footerMapsLink.href = SITE_CONFIG.googleMapsUrl;
    if (copyrightYear) copyrightYear.textContent = new Date().getFullYear();

    const offerSection = document.getElementById("offerBannerSection");
    if (offerSection && SITE_CONFIG.promotionalOffer) {
      if (!SITE_CONFIG.promotionalOffer.enabled) {
        offerSection.hidden = true;
      } else {
        document.getElementById("offerBadge").textContent = SITE_CONFIG.promotionalOffer.badge;
        document.getElementById("offerHeading").textContent = SITE_CONFIG.promotionalOffer.heading;
        document.getElementById("offerDescription").textContent = SITE_CONFIG.promotionalOffer.description;
        document.getElementById("offerCouponCode").textContent = SITE_CONFIG.promotionalOffer.couponCode;
        document.getElementById("offerPercentage").textContent = SITE_CONFIG.promotionalOffer.percentage;
      }
    }
  }

  // Reusable Product Card Builder (Includes Preview + Enquire buttons)
  function buildCakeCard(cake, showBestsellerBadge) {
    const card = document.createElement("article");
    card.className = "pp_card";

    const bestsellerHtml = showBestsellerBadge && cake.topSeller
      ? `<span class="pp_card_bestseller">Bestseller</span>`
      : "";

    const dietaryHtml = cake.dietary
      ? `<span class="pp_meta_chip">${cake.dietary}</span>`
      : "";

    card.innerHTML = `
      <div class="pp_card_media">
        <img src="${cake.image}" alt="${cake.name}" class="pp_card_img" loading="lazy">
        <span class="pp_card_cat">${cake.category}</span>
        ${bestsellerHtml}
      </div>
      <div class="pp_card_body">
        <h3 class="pp_card_title">${cake.name}</h3>
        <div class="pp_card_meta">
          <span class="pp_meta_chip">${cake.weight}</span>
          ${dietaryHtml}
        </div>
        <div class="pp_card_footer">
          <div class="pp_card_price">
            ${formatINR(cake.price)} <span class="pp_card_price_sub">onwards</span>
          </div>
          <div class="pp_card_actions">
            <button class="pp_card_preview_btn" type="button">
              <i class="ri-eye-line"></i>
              <span>Preview</span>
            </button>
            <button class="pp_card_wa_btn" type="button">
              <i class="ri-whatsapp-line"></i>
              <span>Enquire</span>
            </button>
          </div>
        </div>
      </div>
    `;

    card.querySelector(".pp_card_preview_btn").addEventListener("click", () => {
      openCakePreview(cake);
    });

    card.querySelector(".pp_card_wa_btn").addEventListener("click", () => {
      enquireForCake(cake);
    });

    return card;
  }

  // Render Top Sellers (Home Page)
  function renderTopSellers() {
    const container = document.getElementById("topSellerGrid");
    if (!container) return;
    container.innerHTML = "";

    const topSellers = SITE_CONFIG.cakes.filter((cake) => cake.topSeller).slice(0, 3);
    topSellers.forEach((cake) => {
      container.appendChild(buildCakeCard(cake, true));
    });
  }

  // Render Signature Cake Collection (Home Page – up to 6 items + View All button)
  function renderHomeCakeCollection() {
    const container = document.getElementById("cakeCollectionGrid");
    if (!container) return;

    const filtered = SITE_CONFIG.cakes.filter((cake) => {
      return activeHomeCategory === "All" || cake.category === activeHomeCategory;
    });

    container.innerHTML = "";
    filtered.slice(0, 8).forEach((cake) => {
      container.appendChild(buildCakeCard(cake, false));
    });
  }

  // Render All Cakes Page (cakes.html – shows all matching cakes)
  function renderAllCakesPage() {
    const container = document.getElementById("allCakesGrid");
    if (!container) return;

    const filtered = SITE_CONFIG.cakes.filter((cake) => {
      return activeAllCategory === "All" || cake.category === activeAllCategory;
    });

    container.innerHTML = "";
    filtered.forEach((cake) => {
      container.appendChild(buildCakeCard(cake, cake.topSeller));
    });
  }

  // Render Upgraded Portfolio Gallery & Lightbox
  function renderGallery() {
    const container = document.getElementById("cakeGalleryGrid");
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    if (!container) return;
    container.innerHTML = "";

    SITE_CONFIG.gallery.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pp_portfolio_card" + (item.featured ? " pp_portfolio_card_featured" : "");
      btn.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="pp_portfolio_img" loading="lazy">
        <div class="pp_portfolio_overlay">
          <div class="pp_portfolio_top">
            <span class="pp_portfolio_tag">${item.tag}</span>
            <span class="pp_portfolio_zoom"><i class="ri-zoom-in-line"></i></span>
          </div>
          <span class="pp_portfolio_title">${item.title}</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        lightboxImg.src = item.image;
        lightboxImg.alt = item.title;
        lightboxCaption.textContent = item.title;
        lightbox.classList.add("pp_lightbox_open");
        lightbox.setAttribute("aria-hidden", "false");
      });
      container.appendChild(btn);
    });

    function closeLightbox() {
      lightbox.classList.remove("pp_lightbox_open");
      lightbox.setAttribute("aria-hidden", "true");
    }

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox && lightbox.classList.contains("pp_lightbox_open")) {
        closeLightbox();
      }
    });
  }

  // Render Static Customer Reviews
  function renderReviews() {
    const container = document.getElementById("reviewsGrid");
    if (!container) return;
    container.innerHTML = "";

    SITE_CONFIG.reviews.forEach((rev) => {
      const card = document.createElement("article");
      card.className = "pp_review_card";
      const starsCount = Math.max(1, Math.min(5, Number(rev.rating) || 5));
      const starsHtml = Array(starsCount).fill('<i class="ri-star-fill"></i>').join("");

      card.innerHTML = `
        <div class="pp_review_stars" aria-label="${starsCount} out of 5 stars">${starsHtml}</div>
        <p class="pp_review_text">"${rev.text}"</p>
        <div class="pp_review_footer">
          <span class="pp_review_avatar">${rev.initials || rev.name.slice(0, 2).toUpperCase()}</span>
          <div>
            <div class="pp_review_author">${rev.name}</div>
            <div class="pp_review_occasion">${rev.occasion || "Verified Customer"}</div>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  // Render FAQ Accordion
  function renderFaqs() {
    const container = document.getElementById("faqList");
    if (!container) return;
    container.innerHTML = "";

    SITE_CONFIG.faqs.forEach((faq, index) => {
      const item = document.createElement("div");
      item.className = "pp_faq_item" + (index === 0 ? " pp_faq_item_open" : "");
      item.innerHTML = `
        <button class="pp_faq_question" type="button" aria-expanded="${index === 0 ? "true" : "false"}">
          <span>${faq.question}</span>
          <i class="ri-arrow-down-s-line"></i>
        </button>
        <div class="pp_faq_answer">
          <p>${faq.answer}</p>
        </div>
      `;

      const qBtn = item.querySelector(".pp_faq_question");
      qBtn.addEventListener("click", () => {
        const isOpen = item.classList.contains("pp_faq_item_open");
        container.querySelectorAll(".pp_faq_item").forEach((el) => {
          el.classList.remove("pp_faq_item_open");
          el.querySelector(".pp_faq_question").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("pp_faq_item_open");
          qBtn.setAttribute("aria-expanded", "true");
        }
      });

      container.appendChild(item);
    });
  }

  // Navigation, Mobile Drawer & Active Scroll Link
  function initNavigation() {
    const menuToggle = document.getElementById("menuToggle");
    const menuClose = document.getElementById("menuClose");
    const mobileOverlay = document.getElementById("mobileOverlay");
    const mobileLinks = document.querySelectorAll(".pp_mobile_link");
    const desktopLinks = document.querySelectorAll(".pp_nav_link");

    function openDrawer() {
      mobileOverlay.classList.add("pp_mobile_overlay_open");
      mobileOverlay.setAttribute("aria-hidden", "false");
      menuToggle.setAttribute("aria-expanded", "true");
    }

    function closeDrawer() {
      mobileOverlay.classList.remove("pp_mobile_overlay_open");
      mobileOverlay.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle) menuToggle.addEventListener("click", openDrawer);
    if (menuClose) menuClose.addEventListener("click", closeDrawer);
    if (mobileOverlay) {
      mobileOverlay.addEventListener("click", (e) => {
        if (e.target === mobileOverlay) closeDrawer();
      });
    }
    mobileLinks.forEach((link) => link.addEventListener("click", closeDrawer));

    if (document.getElementById("top-sellers")) {
      const sectionIds = ["home", "top-sellers", "our-cakes", "about", "reviews", "contact"];
      window.addEventListener("scroll", () => {
        const scrollPos = window.scrollY + 120;
        let currentId = "home";
        sectionIds.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= scrollPos) {
            currentId = id;
          }
        });
        desktopLinks.forEach((link) => {
          link.classList.toggle("pp_nav_active", link.getAttribute("href") === `#${currentId}`);
        });
      });
    }
  }

  // Bind All Interactive Controls
  function initEventListeners() {
    const homeFilterBar = document.getElementById("categoryFilterBar");
    if (homeFilterBar) {
      homeFilterBar.addEventListener("click", (e) => {
        const btn = e.target.closest(".pp_filter_btn");
        if (!btn) return;
        activeHomeCategory = btn.dataset.category;
        homeFilterBar.querySelectorAll(".pp_filter_btn").forEach((el) => {
          el.classList.remove("pp_filter_active");
        });
        btn.classList.add("pp_filter_active");
        renderHomeCakeCollection();
      });
    }

    const allFilterBar = document.getElementById("allCakesFilterBar");
    if (allFilterBar) {
      const params = new URLSearchParams(window.location.search);
      const urlCat = params.get("category");
      if (urlCat) {
        activeAllCategory = urlCat;
        allFilterBar.querySelectorAll(".pp_filter_btn").forEach((el) => {
          el.classList.toggle("pp_filter_active", el.dataset.category === urlCat);
        });
      }

      allFilterBar.addEventListener("click", (e) => {
        const btn = e.target.closest(".pp_filter_btn");
        if (!btn) return;
        activeAllCategory = btn.dataset.category;
        allFilterBar.querySelectorAll(".pp_filter_btn").forEach((el) => {
          el.classList.remove("pp_filter_active");
        });
        btn.classList.add("pp_filter_active");
        renderAllCakesPage();
      });
    }

    const generalButtons = [
      "headerWhatsAppBtn",
      "mobileWhatsAppBtn",
      "contactWhatsAppBtn",
      "footerWhatsAppBtn"
    ];
    generalButtons.forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", enquireGeneral);
    });

    document.querySelectorAll(".pp_slider_wa_trigger").forEach((btn) => {
      btn.addEventListener("click", enquireGeneral);
    });

    const claimOfferBtn = document.getElementById("claimOfferBtn");
    if (claimOfferBtn) claimOfferBtn.addEventListener("click", enquireOffer);

    document.querySelectorAll(".pp_promo_btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        enquirePromo(btn.dataset.promoTitle, btn.dataset.promoImage);
      });
    });
  }

  // Initialize Website
  document.addEventListener("DOMContentLoaded", () => {
    hydrateSiteConfig();
    initHeroSlider();
    renderTopSellers();
    renderHomeCakeCollection();
    renderAllCakesPage();
    renderGallery();
    renderReviews();
    renderFaqs();
    initPreviewModal();
    initNavigation();
    initEventListeners();
  });
})();
