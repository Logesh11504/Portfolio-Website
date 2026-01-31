(function () {
  emailjs.init("REPLACE_ME_PUBLIC_KEY");
})();

document.querySelector("video").playbackRate = 0.6;

const observerOptions = {
  threshold: 0.15, // Trigger when 15% of the section is visible
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");

      // Optional: Start a number counter for Achievements
      if (entry.target.classList.contains("About_page")) {
        animateNumbers();
      }
    }
  });
}, observerOptions);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

// Function to make numbers "count up"
function animateNumbers() {
  const achievements = document.querySelectorAll(".Achievements");
  achievements.forEach((num) => {
    const target = +num.innerText;
    let count = 0;
    const updateCount = () => {
      if (count < target) {
        count++;
        num.innerText = count;
        setTimeout(updateCount, 100);
      } else {
        num.innerText = target;
      }
    };
    updateCount();
  });
}
const heroContent = document.querySelector(".first_page_content");

document.addEventListener("mousemove", (e) => {
  let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
  let yAxis = (window.innerHeight / 2 - e.pageY) / 25;

  // Applies a slight 3D tilt based on mouse position
  heroContent.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Reset when mouse leaves
document.addEventListener("mouseleave", () => {
  heroContent.style.transform = `rotateY(0deg) rotateX(0deg)`;
  heroContent.style.transition = "all 0.5s ease";
});
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
      }
    });
  },
  { threshold: 0.1 },
);

// Target the elements you want to animate
document
  .querySelectorAll(
    ".certficate_card, .awards_div1, .awards_div2, .skills_list",
  )
  .forEach((el) => {
    observer.observe(el);
  });

document
  .getElementById("contactForm")
  .addEventListener("submit", function (event) {
    event.preventDefault(); // Prevents the page from reloading

    const btn = document.querySelector(".contact_button");
    const successMsg = document.getElementById("form-message-success");

    btn.value = "Sending...";

    // Replace these IDs with yours from Step 1
    const serviceID = "REPLACE_ME_SERVICE_ID";
    const templateID = "REPLACE_ME_TEMPLATE_ID";

    emailjs.sendForm(serviceID, templateID, this).then(
      () => {
        btn.value = "Send Message";
        successMsg.style.display = "block"; // Show success message
        this.reset(); // Clear the form
      },
      (err) => {
        btn.value = "Send Message";
        alert("Oops! Something went wrong: " + JSON.stringify(err));
      },
    );
  });
