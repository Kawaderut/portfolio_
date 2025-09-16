// Navbar active link on scroll
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".navbar a");

window.onscroll = () => {
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => {
        link.classList.remove("active");
        document.querySelector(".navbar a[href*=" + id + "]").classList.add("active");
      });
    }
  });
};

// Portfolio filter
const filterBtns = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-box");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-filter");
    portfolioItems.forEach(item => {
      if (category === "all" || item.getAttribute("data-category") === category) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Case Study Modals
const caseBtns = document.querySelectorAll(".case-btn");
const modals = document.querySelectorAll(".modal");
const closeBtns = document.querySelectorAll(".modal .close");

caseBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const modalId = btn.getAttribute("data-modal");
    const modal = document.getElementById(modalId);

    modal.style.display = "flex";

    const demoUrl = modal.getAttribute("data-demo");
    const demoBtn = modal.querySelector(".live-demo-btn");
    if (demoBtn) {
      if (demoUrl && demoUrl !== "") {
        demoBtn.style.display = "inline-block";
        demoBtn.setAttribute("href", demoUrl);
      } else {
        demoBtn.style.display = "none";
      }
    }
  });
});

closeBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".modal").style.display = "none";
  });
});

window.addEventListener("click", (e) => {
  modals.forEach(modal => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});

// Contact Form (EmailJS)
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    showFormMessage("⚠️ Please fill all fields.", "error");
    return;
  }

  showFormMessage("⏳ Sending your message...", "loading");

  // Replace with your EmailJS IDs
  emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
    from_name: name,
    from_email: email,
    message: message
  }).then(() => {
    showFormMessage("✅ Thank you! Your message has been sent.", "success");
    contactForm.reset();
  }).catch((error) => {
    console.error("EmailJS Error:", error);
    showFormMessage("❌ Something went wrong. Try again.", "error");
  });
});

function showFormMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = `form-message ${type}`;
}
