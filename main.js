document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section[id]");
  const serviceSelect = document.getElementById("service");
  const serviceButtons = document.querySelectorAll(".select-service");
  const form = document.getElementById("orderForm");
  const toast = document.getElementById("toast");
  const dateInput = document.getElementById("date");

  // Không cho chọn ngày trong quá khứ.
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // Menu mobile.
  menuToggle?.addEventListener("click", () => {
    const opened = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", opened);
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Header khi cuộn.
  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 20);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Active menu theo section đang xem.
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.remove("active"));
      const current = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      current?.classList.add("active");
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

  sections.forEach(section => observer.observe(section));

  // Chọn nhanh gói dịch vụ.
  serviceButtons.forEach(button => {
    button.addEventListener("click", () => {
      if (serviceSelect) {
        serviceSelect.value = button.dataset.service || "";
      }
    });
  });

  // Hiệu ứng xuất hiện khi cuộn.
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  // Demo đặt lịch phía frontend.
  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = serviceSelect.value;

    if (!fullname || !phone || !service) {
      showToast("Vui lòng điền đầy đủ thông tin bắt buộc.");
      return;
    }

    showToast(`Cảm ơn ${fullname}! Yêu cầu đặt lịch đã được ghi nhận.`);
    form.reset();
  });

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 3500);
  }
});