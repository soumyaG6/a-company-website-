// Active menu - handle both page links and anchor links
var page = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".navbar a").forEach(link => {
  var href = link.getAttribute("href");
  if (href.startsWith("#")) {
    // Anchor link - check if we're on the correct page
    if (page === "index.html" || page === "") {
      link.classList.remove("active");
    }
  } else if (href === page) {
    link.classList.add("active");
  }
});

// Highlight current anchor on scroll
window.addEventListener("scroll", function() {
  var sections = document.querySelectorAll(".section, .hero");
  var navLinks = document.querySelectorAll(".nav-links a[href^='#']");
  
  sections.forEach(section => {
    var top = section.offsetTop - 200;
    var bottom = top + section.offsetHeight;
    var scroll = window.scrollY;
    var id = section.getAttribute("id");
    
    if (scroll >= top && scroll <= bottom) {
      navLinks.forEach(link => link.classList.remove("active"));
      var activeLink = document.querySelector(".nav-links a[href='#" + id + "']");
      if (activeLink) activeLink.classList.add("active");
    }
  });
});

// Contact form submission
var form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    
    var name = form.querySelector("input[type='text']").value;
    var email = form.querySelector("input[type='email']").value;
    var service = form.querySelector("select").value;
    
    // Show success message
    alert("Thank you, " + name + "!\n\nYour message has been received.\nWe'll contact you at " + email + " shortly.");
    form.reset();
  });
}

// Smooth scroll for anchor links
document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", function(e) {
    var href = this.getAttribute("href");
    if (href !== "#") {
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});
