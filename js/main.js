// ===== Particle Network System =====
(function () {
  var canvas = document.getElementById("particleCanvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var particles = [];
  var mouse = { x: -1000, y: -1000 };
  var particleCount = 50;
  var connectionDistance = 120;
  var mouseRadius = 200;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.5 + 0.1,
      hue: Math.random() * 30 + 15 // orange range
    };
  }

  function init() {
    resize();
    particles = [];
    var count = window.innerWidth < 768 ? 25 : particleCount;
    for (var i = 0; i < count; i++) {
      particles.push(createParticle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];

      // Update position
      p.x += p.vx;
      p.y += p.vy;

      // Bounce off edges
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      // Mouse interaction — gentle push
      var dx = mouse.x - p.x;
      var dy = mouse.y - p.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouseRadius) {
        var force = (mouseRadius - dist) / mouseRadius * 0.02;
        p.vx -= dx * force;
        p.vy -= dy * force;
      }

      // Damping
      p.vx *= 0.999;
      p.vy *= 0.999;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = "hsla(" + p.hue + ", 70%, 65%, " + p.opacity + ")";
      ctx.fill();

      // Draw connections
      for (var j = i + 1; j < particles.length; j++) {
        var p2 = particles[j];
        var dx2 = p.x - p2.x;
        var dy2 = p.y - p2.y;
        var dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
        if (dist2 < connectionDistance) {
          var alpha = (1 - dist2 / connectionDistance) * 0.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = "rgba(255, 107, 0, " + alpha + ")";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }

      // Mouse connections
      if (dist < mouseRadius) {
        var alpha2 = (1 - dist / mouseRadius) * 0.3;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = "rgba(255, 107, 0, " + alpha2 + ")";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    requestAnimationFrame(animate);
  }

  // Track mouse
  if (window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("mousemove", function (e) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
  }

  window.addEventListener("resize", function () {
    resize();
  });

  init();
  animate();
})();

// ===== Page Loader =====
(function () {
  var loader = document.getElementById("pageLoader");
  if (!loader) return;
  window.addEventListener("load", function () {
    setTimeout(function () {
      loader.classList.add("loaded");
    }, 800);
  });
  // Fallback: hide loader after 3s max
  setTimeout(function () {
    loader.classList.add("loaded");
  }, 3000);
})();

// ===== Text Scramble Effect =====
(function () {
  var scrambleEls = document.querySelectorAll("[data-scramble]");
  if (!scrambleEls.length) return;

  var chars = "!@#$%^&*()_+-=[]{}|;:',.<>?/~`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  function scramble(el) {
    var original = el.textContent;
    var iterations = 0;
    var interval = setInterval(function () {
      el.textContent = original
        .split("")
        .map(function (char, i) {
          if (i < iterations) return original[i];
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");
      if (iterations >= original.length) clearInterval(interval);
      iterations += 1 / 2;
    }, 30);
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          scramble(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  scrambleEls.forEach(function (el) {
    observer.observe(el);
  });
})();

// ===== Scroll Progress Bar =====
(function () {
  var bar = document.getElementById("scrollProgress");
  if (!bar) return;
  function updateProgress() {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
})();

// ===== Custom Cursor =====
(function () {
  var dot = document.getElementById("cursorDot");
  var ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;

  // Only on devices with fine pointer
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  var mouseX = 0, mouseY = 0;
  var ringX = 0, ringY = 0;
  var firstMove = true;

  document.addEventListener("mousemove", function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
    dot.style.opacity = "1";
    ring.style.opacity = "1";
    if (firstMove) {
      ringX = mouseX;
      ringY = mouseY;
      firstMove = false;
    }
  });

  document.addEventListener("mouseleave", function () {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  var hoverTargets = document.querySelectorAll("a, button, .work-card, .featured-card, .filter-btn, .contact-item, .adv-card");
  hoverTargets.forEach(function (el) {
    el.addEventListener("mouseenter", function () { ring.classList.add("hover"); });
    el.addEventListener("mouseleave", function () { ring.classList.remove("hover"); });
  });
})();

// ===== Cursor Spotlight =====
(function () {
  var spotlight = document.getElementById("cursorSpotlight");
  if (!spotlight) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.addEventListener("mousemove", function (e) {
    spotlight.style.left = e.clientX + "px";
    spotlight.style.top = e.clientY + "px";
  }, { passive: true });
})();

// ===== Magnetic Buttons =====
(function () {
  if (!window.matchMedia("(hover: hover)").matches) return;

  var magneticEls = document.querySelectorAll(".btn, .nav-logo, .filter-btn");
  magneticEls.forEach(function (el) {
    el.addEventListener("mousemove", function (e) {
      var rect = el.getBoundingClientRect();
      var x = e.clientX - rect.left - rect.width / 2;
      var y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = "translate(" + (x * 0.3) + "px, " + (y * 0.3) + "px)";
    });

    el.addEventListener("mouseleave", function () {
      el.style.transform = "";
    });
  });
})();

// ===== Mobile Nav Toggle =====
(function () {
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      toggle.classList.toggle("open");
      links.classList.toggle("open");
    });

    links.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.classList.remove("open");
        links.classList.remove("open");
      });
    });
  }
})();

// ===== Nav Background on Scroll =====
(function () {
  var nav = document.getElementById("mainNav");
  if (!nav) return;
  function updateNav() {
    if (window.scrollY > 50) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();
})();

// ===== Smooth Scroll for Anchor Links =====
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      if (targetId === "#") return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
})();

// ===== Active Nav Link Based on Scroll =====
(function () {
  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll(".nav-links a");
  if (!sections.length || !navLinks.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + id) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    { rootMargin: "-20% 0px -60% 0px" }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();

// ===== Scroll Reveal Animations =====
(function () {
  var reveals = document.querySelectorAll(".reveal, .reveal-card");
  if (!reveals.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
        }
      });
    },
    { rootMargin: "0px 0px -80px 0px", threshold: 0.1 }
  );

  reveals.forEach(function (el) {
    observer.observe(el);
  });
})();

// ===== 3D Tilt Effect on Cards =====
(function () {
  if (!window.matchMedia("(hover: hover)").matches) return;

  var tiltCards = document.querySelectorAll("[data-tilt]");
  tiltCards.forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var centerX = rect.width / 2;
      var centerY = rect.height / 2;
      var rotateX = ((y - centerY) / centerY) * -6;
      var rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = "perspective(800px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) translateY(-4px)";

      // Move shine
      var shine = card.querySelector(".card-shine");
      if (shine) {
        shine.style.setProperty("--shine-x", x + "px");
        shine.style.setProperty("--shine-y", y + "px");
        shine.style.background = "radial-gradient(circle at " + x + "px " + y + "px, rgba(255, 107, 0, 0.12) 0%, transparent 60%)";
      }
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
      var shine = card.querySelector(".card-shine");
      if (shine) {
        shine.style.background = "";
      }
    });
  });
})();

// ===== Works Accordion =====
(function () {
  var projects = document.querySelectorAll(".work-project");
  projects.forEach(function (project) {
    var header = project.querySelector(".work-project-header");
    var imagesDiv = project.querySelector(".work-images");
    if (!header || !imagesDiv) return;

    function expandProject() {
      var scrollY = window.scrollY;
      // Close all, then open clicked
      projects.forEach(function (p) {
        if (p !== project) {
          p.classList.remove("open");
          var imgs = p.querySelector(".work-images");
          if (imgs) imgs.style.maxHeight = "0px";
        }
      });
      project.classList.add("open");
      imagesDiv.style.maxHeight = imagesDiv.scrollHeight + "px";
      // Restore scroll position after layout settles
      requestAnimationFrame(function () {
        window.scrollTo(0, scrollY);
      });
    }

    function collapseProject() {
      var scrollY = window.scrollY;
      project.classList.remove("open");
      imagesDiv.style.maxHeight = "0px";
      requestAnimationFrame(function () {
        window.scrollTo(0, scrollY);
      });
    }

    header.addEventListener("click", function () {
      if (project.classList.contains("open")) {
        collapseProject();
      } else {
        expandProject();
      }
    });

    // Recalculate on image load
    imagesDiv.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("load", function () {
        if (project.classList.contains("open")) {
          imagesDiv.style.maxHeight = imagesDiv.scrollHeight + "px";
        }
      });
    });
  });
})();

// ===== Works Filter =====
(function () {
  var filterBtns = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".work-card");
  if (!filterBtns.length) return;

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");

      var filter = btn.getAttribute("data-filter");
      cards.forEach(function (card, index) {
        var cat = card.getAttribute("data-category");
        var show = filter === "all" || cat === filter;

        if (show) {
          card.style.display = "block";
          card.style.animation = "fadeInUp 0.4s ease " + (index * 0.05) + "s both";
        } else {
          card.style.display = "none";
          card.style.animation = "";
        }
      });
    });
  });

  // Add fadeInUp keyframes dynamically
  var style = document.createElement("style");
  style.textContent = "@keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }";
  document.head.appendChild(style);
})();

// ===== Lightbox with Multi-Image Support =====
(function () {
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxCounter = document.getElementById("lightboxCounter");
  var closeBtn = document.getElementById("lightboxClose");
  var prevBtn = document.getElementById("lightboxPrev");
  var nextBtn = document.getElementById("lightboxNext");
  var cards = document.querySelectorAll(".work-card");

  if (!lightbox || !cards.length) return;

  var currentImages = [];
  var currentIndex = 0;
  var currentTitle = "";
  var currentDesc = "";

  function showImage(index) {
    currentIndex = index;
    lightboxImg.style.opacity = "0";
    lightboxImg.style.transform = "scale(0.95)";

    setTimeout(function () {
      lightboxImg.src = currentImages[index];
      lightboxCaption.textContent = currentTitle + " — " + (index + 1) + "/" + currentImages.length;
      lightboxCounter.textContent = currentDesc;
      lightboxImg.style.opacity = "1";
      lightboxImg.style.transform = "scale(1)";
    }, 150);

    if (currentImages.length <= 1) {
      prevBtn.classList.add("hidden");
      nextBtn.classList.add("hidden");
    } else {
      prevBtn.classList.remove("hidden");
      nextBtn.classList.remove("hidden");
    }
  }

  function prevImage() {
    if (currentImages.length === 0) return;
    var idx = (currentIndex - 1 + currentImages.length) % currentImages.length;
    showImage(idx);
  }

  function nextImage() {
    if (currentImages.length === 0) return;
    var idx = (currentIndex + 1) % currentImages.length;
    showImage(idx);
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      var imagesStr = card.getAttribute("data-images") || "";
      currentImages = imagesStr.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
      currentTitle = card.getAttribute("data-title") || "";
      currentDesc = card.getAttribute("data-desc") || "";

      if (currentImages.length > 0) {
        showImage(0);
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  prevBtn.addEventListener("click", function (e) { e.stopPropagation(); prevImage(); });
  nextBtn.addEventListener("click", function (e) { e.stopPropagation(); nextImage(); });

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") prevImage();
    if (e.key === "ArrowRight") nextImage();
  });
})();

// ===== Parallax Effect on Hero Orbs =====
(function () {
  if (!window.matchMedia("(hover: hover)").matches) return;
  var orbs = document.querySelectorAll(".hero-orb");
  if (!orbs.length) return;

  window.addEventListener("mousemove", function (e) {
    var x = (e.clientX / window.innerWidth - 0.5) * 2;
    var y = (e.clientY / window.innerHeight - 0.5) * 2;
    orbs.forEach(function (orb, i) {
      var speed = (i + 1) * 15;
      orb.style.transform = "translate(" + (x * speed) + "px, " + (y * speed) + "px)";
    });
  }, { passive: true });
})();

// ===== Smooth Counter Animation for Award Icons =====
(function () {
  var awardItems = document.querySelectorAll(".award-icon");
  if (!awardItems.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.animation = "popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  awardItems.forEach(function (icon) {
    icon.style.opacity = "0";
    icon.style.transform = "scale(0)";
    observer.observe(icon);
  });

  var style = document.createElement("style");
  style.textContent = "@keyframes popIn { from { opacity:0; transform:scale(0) rotate(-20deg); } to { opacity:1; transform:scale(1) rotate(0deg); } }";
  document.head.appendChild(style);
})();

// ===== Scroll-Based Section Parallax =====
(function () {
  if (!window.matchMedia("(hover: hover)").matches) return;
  var sections = document.querySelectorAll(".section, .hero");

  function onScroll() {
    var scrollY = window.scrollY;
    sections.forEach(function (section) {
      var rect = section.getBoundingClientRect();
      var speed = 0.05;
      var yPos = (rect.top * speed);
      section.style.setProperty("--parallax-y", yPos + "px");
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

// ===== Infinite Canvas Pan & Zoom =====
(function () {
  var container = document.getElementById("canvasContainer");
  var surface = document.getElementById("canvasSurface");
  var zoomLabel = document.getElementById("zoomLabel");
  if (!container || !surface) return;

  var scale = 1;
  var offsetX = 0;
  var offsetY = 0;
  var isDragging = false;
  var startX = 0;
  var startY = 0;
  var startOffsetX = 0;
  var startOffsetY = 0;
  var minScale = 0.3;
  var maxScale = 2.5;

  function updateTransform() {
    surface.style.transform = "translate(" + offsetX + "px, " + offsetY + "px) scale(" + scale + ")";
    if (zoomLabel) {
      zoomLabel.textContent = Math.round(scale * 100) + "%";
    }
  }

  // Center the canvas initially
  function centerCanvas() {
    var containerRect = container.getBoundingClientRect();
    var surfaceW = 2000 * scale;
    var surfaceH = 1500 * scale;
    offsetX = (containerRect.width - surfaceW) / 2;
    offsetY = (containerRect.height - surfaceH) / 2;
    updateTransform();
  }

  // Mouse wheel zoom
  container.addEventListener("wheel", function (e) {
    e.preventDefault();
    var rect = container.getBoundingClientRect();
    var mouseX = e.clientX - rect.left;
    var mouseY = e.clientY - rect.top;

    var delta = e.deltaY > 0 ? -0.1 : 0.1;
    var newScale = Math.min(maxScale, Math.max(minScale, scale + delta));

    // Zoom toward cursor
    var scaleRatio = newScale / scale;
    offsetX = mouseX - (mouseX - offsetX) * scaleRatio;
    offsetY = mouseY - (mouseY - offsetY) * scaleRatio;

    scale = newScale;
    updateTransform();
  }, { passive: false });

  // Mouse drag to pan
  container.addEventListener("mousedown", function (e) {
    if (e.target.closest(".cert-item")) return;
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    startOffsetX = offsetX;
    startOffsetY = offsetY;
    container.style.cursor = "grabbing";
  });

  document.addEventListener("mousemove", function (e) {
    if (!isDragging) return;
    offsetX = startOffsetX + (e.clientX - startX);
    offsetY = startOffsetY + (e.clientY - startY);
    updateTransform();
  });

  document.addEventListener("mouseup", function () {
    if (isDragging) {
      isDragging = false;
      container.style.cursor = "grab";
    }
  });

  // Touch support
  var lastTouchDist = 0;
  var lastTouchCenter = { x: 0, y: 0 };
  var touchStartOffset = { x: 0, y: 0 };

  container.addEventListener("touchstart", function (e) {
    if (e.touches.length === 1) {
      isDragging = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startOffsetX = offsetX;
      startOffsetY = offsetY;
    } else if (e.touches.length === 2) {
      isDragging = false;
      var dx = e.touches[0].clientX - e.touches[1].clientX;
      var dy = e.touches[0].clientY - e.touches[1].clientY;
      lastTouchDist = Math.sqrt(dx * dx + dy * dy);
      lastTouchCenter = {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2
      };
      touchStartOffset = { x: offsetX, y: offsetY };
    }
  }, { passive: true });

  container.addEventListener("touchmove", function (e) {
    e.preventDefault();
    if (e.touches.length === 1 && isDragging) {
      offsetX = startOffsetX + (e.touches[0].clientX - startX);
      offsetY = startOffsetY + (e.touches[0].clientY - startY);
      updateTransform();
    } else if (e.touches.length === 2) {
      var dx = e.touches[0].clientX - e.touches[1].clientX;
      var dy = e.touches[0].clientY - e.touches[1].clientY;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var scaleChange = dist / lastTouchDist;
      var newScale = Math.min(maxScale, Math.max(minScale, scale * scaleChange));

      var rect = container.getBoundingClientRect();
      var cx = lastTouchCenter.x - rect.left;
      var cy = lastTouchCenter.y - rect.top;
      var scaleRatio = newScale / scale;
      offsetX = cx - (cx - touchStartOffset.x) * scaleRatio;
      offsetY = cy - (cy - touchStartOffset.y) * scaleRatio;

      scale = newScale;
      lastTouchDist = dist;
      touchStartOffset = { x: offsetX, y: offsetY };
      updateTransform();
    }
  }, { passive: false });

  container.addEventListener("touchend", function () {
    isDragging = false;
  });

  // Zoom controls
  var controls = document.querySelectorAll(".canvas-btn[data-action]");
  controls.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var action = btn.getAttribute("data-action");
      var containerRect = container.getBoundingClientRect();
      var centerX = containerRect.width / 2;
      var centerY = containerRect.height / 2;

      if (action === "zoom-in") {
        var newScale = Math.min(maxScale, scale + 0.15);
        var ratio = newScale / scale;
        offsetX = centerX - (centerX - offsetX) * ratio;
        offsetY = centerY - (centerY - offsetY) * ratio;
        scale = newScale;
      } else if (action === "zoom-out") {
        var newScale2 = Math.max(minScale, scale - 0.15);
        var ratio2 = newScale2 / scale;
        offsetX = centerX - (centerX - offsetX) * ratio2;
        offsetY = centerY - (centerY - offsetY) * ratio2;
        scale = newScale2;
      } else if (action === "zoom-reset") {
        scale = 1;
        centerCanvas();
        return;
      }
      updateTransform();
    });
  });

  // Double-click to reset
  container.addEventListener("dblclick", function (e) {
    if (e.target.closest(".cert-item")) return;
    scale = 1;
    centerCanvas();
  });

  // Init
  centerCanvas();
})();

// ===== Glitch on Hero Title Hover =====
(function () {
  var heroTitle = document.querySelector(".hero h1");
  if (!heroTitle) return;

  heroTitle.addEventListener("mouseenter", function () {
    heroTitle.style.animation = "none";
    void heroTitle.offsetWidth; // trigger reflow
    heroTitle.style.animation = "";
  });
})();

// ===== Copy Email =====
(function () {
  var toast = document.getElementById("toast");
  if (!toast) return;

  function showToast() {
    toast.classList.add("show");
    setTimeout(function () {
      toast.classList.remove("show");
    }, 2500);
  }

  var copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      navigator.clipboard.writeText("18723777508y@gmail.com").then(showToast);
    });
  }

  document.querySelectorAll(".copy-email").forEach(function (el) {
    el.style.cursor = "pointer";
    el.addEventListener("click", function () {
      navigator.clipboard.writeText("18723777508y@gmail.com").then(showToast);
    });
  });
})();
