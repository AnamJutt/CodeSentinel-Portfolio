let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick=() =>{
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll = () =>{
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}
  // Animate skill bars when they come into view
  const skillsSection = document.querySelector("#skills");
  const skillFills = document.querySelectorAll(".skill-fill");

  function animateSkills() {
    const sectionTop = skillsSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 100) {
      skillFills.forEach(fill => {
        const percent = fill.getAttribute("data-percent");
        fill.style.width = percent + "%";
      });
      window.removeEventListener("scroll", animateSkills);
    }
  }

  window.addEventListener("scroll", animateSkills);

