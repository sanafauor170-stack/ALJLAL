/*
  إعدادات الشركة:
  استبدل الرقم أدناه برقم واتساب الشركة مع رمز الدولة، دون + أو مسافات.
  مثال توضيحي فقط: 9627XXXXXXXX أو 2010XXXXXXXX
*/
const WHATSAPP_NUMBER = "963947502499";

// عناصر الواجهة
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
}

// قائمة الهاتف
menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// السنة الحالية
document.getElementById("year").textContent = new Date().getFullYear();

// تأثير الظهور عند التمرير
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach(element => element.classList.add("visible"));
}

// زر العودة للأعلى
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  toTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// تمييز رابط القسم الظاهر
const pageSections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        document.querySelectorAll(".main-nav a").forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  pageSections.forEach(section => sectionObserver.observe(section));
}

// تصفية معرض الأعمال
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryCards = document.querySelectorAll(".gallery-card");
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    galleryCards.forEach(card => {
      const visible = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

// تكبير صور المعرض Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector("img");
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.removeAttribute("src");
}
galleryCards.forEach(card => {
  card.addEventListener("click", () => {
    lightboxImage.src = card.dataset.full;
    lightboxImage.alt = card.querySelector("img").alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLightbox();
});

// التحقق من رقم واتساب قبل فتحه
function hasConfiguredWhatsApp() {
  return /^\d{8,15}$/.test(WHATSAPP_NUMBER) && WHATSAPP_NUMBER !== "0937242205";
}
function openWhatsApp(message = "") {
  if (!hasConfiguredWhatsApp()) {
    showToast("أضف رقم واتساب الشركة في أعلى ملف script.js أولاً.");
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
document.getElementById("whatsappFloat").addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp();
});

// نموذج التواصل: يجهز رسالة واتساب ولا يدعي إرسالها تلقائياً
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const service = String(data.get("service") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!name || !phone || !service) {
    showToast("يرجى تعبئة الاسم والهاتف واختيار الخدمة.");
    return;
  }
  const text = [
    "مرحباً شركة الجلال، أود الاستفسار عن مشروع خشبي.",
    `الاسم: ${name}`,
    `رقم الهاتف: ${phone}`,
    `الخدمة المطلوبة: ${service}`,
    `تفاصيل المشروع: ${message || "أرغب بالتواصل لمعرفة التفاصيل."}`
  ].join("\n");
  openWhatsApp(text);
});
