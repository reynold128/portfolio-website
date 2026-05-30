window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 2000);
});

document.addEventListener("DOMContentLoaded", () => {
    const navItems = document.querySelectorAll(".nav-item");
  
    navItems.forEach(item => {
      item.addEventListener("click", () => {
        navItems.forEach(i => i.classList.remove("active"));

        item.classList.add("active");
      });
    });
  });

  function scrollToSection(id) {
    const section = document.getElementById(id);
  
    window.scrollTo({
      top: section.offsetTop,
      behavior: "smooth"
    });
  }  

  const stack = document.querySelector(".stack");

  stack.addEventListener("click", (e) => {
    if (e.target.tagName !== "IMG") return;
  
    const clicked = e.target;
    stack.insertBefore(clicked, stack.firstElementChild);
  });

  const canvas = document.getElementById("energyCanvas");
  const ctx = canvas.getContext("2d");
  
  const radar = document.querySelector(".radar");
  
  canvas.width = radar.offsetWidth;
  canvas.height = radar.offsetHeight;
  
  let particles = [];
  
  class Particle {
    constructor() {
      this.x = canvas.width / 2;
      this.y = canvas.height / 2;
  
      this.angle = Math.random() * Math.PI * 2;
      this.speed = Math.random() * 2 + 0.5;
  
      this.size = Math.random() * 2 + 1;
  
      this.life = 100;
    }
  
    update() {
      this.x += Math.cos(this.angle) * this.speed;
      this.y += Math.sin(this.angle) * this.speed;
  
      this.life--;
    }
  
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
  
      ctx.fillStyle = "rgba(150, 220, 255, 0.8)";
      ctx.shadowBlur = 10;
      ctx.shadowColor = "cyan";
  
      ctx.fill();
    }
  }

  function createParticles() {
    for (let i = 0; i < 8; i++) {
      particles.push(new Particle());
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  
    createParticles();
  
    particles.forEach((p, i) => {
      p.update();
      p.draw();
  
      if (p.life <= 0) {
        particles.splice(i, 1);
      }
    });
  
    requestAnimationFrame(animateParticles);
  }
  
  animateParticles();  

document.addEventListener("DOMContentLoaded", () => {

  const canvas = document.querySelector(".thunder-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  function drawLightning() {
    let x = Math.random() * canvas.width;
    let y = 0;

    ctx.beginPath();
    ctx.moveTo(x, y);

    for (let i = 0; i < 20; i++) {
      x += (Math.random() - 0.5) * 60;
      y += canvas.height / 20;
      ctx.lineTo(x, y);
    }

    ctx.strokeStyle = "white";
    ctx.lineWidth = 2;

    ctx.shadowBlur = 30;
    ctx.shadowColor = "red";

    ctx.stroke();
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const bolts = Math.floor(Math.random() * 3) + 1;

    for (let i = 0; i < bolts; i++) {
      drawLightning();
    }

    setTimeout(() => {
      requestAnimationFrame(animate);
    }, Math.random() * 500 + 300);
  }

  animate();

});

const form = document.querySelector(".contact-form");

if (form) {

  function createBubble() {
    const bubble = document.createElement("span");
    bubble.classList.add("bubble");

    const size = Math.random() * 40 + 15;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";

    bubble.style.left = Math.random() * form.offsetWidth + "px";

    bubble.style.bottom = "-80px";

    form.appendChild(bubble);

    let y = 0;

    const speed = Math.random() * 1.8 + 1.8;
    const drift = (Math.random() - 0.5) * 1.5;

    function animate() {
      y += speed;

      bubble.style.transform =
        `translate(${drift * y}px, -${y}px)`;

      bubble.style.opacity = 1 - y / 500;

      if (y < 500) {
        requestAnimationFrame(animate);
      } else {
        bubble.remove();
      }
    }

    animate();
  }

  setInterval(() => {
    for (let i = 0; i < 2; i++) {
      createBubble();
    }
  }, 300);
}