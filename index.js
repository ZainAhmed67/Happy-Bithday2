const leafContainer = document.querySelector('.leaves');

// Create random falling leaves
function createLeaf() {
  const leaf = document.createElement('div');
  leaf.classList.add('leaf');
  leaf.style.left = Math.random() * 100 + 'vw';
  leaf.style.animationDuration = 4 + Math.random() * 3 + 's';
  leaf.style.animationDelay = '0s';
  leafContainer.appendChild(leaf);

  setTimeout(() => {
    leaf.remove();
  }, 7000);
}

// Generate leaves every 200ms
const leafInterval = setInterval(createLeaf, 200);

// After 5s → fade leaves + start fireworks + hearts
setTimeout(() => {
  clearInterval(leafInterval);

  // Fade out leaves instead of cut
  document.querySelectorAll('.leaf').forEach(leaf => {
    leaf.classList.add('fade-out');
    setTimeout(() => leaf.remove(), 1500);
  });

  // Start fireworks and hearts
  startFireworks();
  startHearts();

}, 5000);

// Show button after 5 seconds
setTimeout(() => {
  document.getElementById('celebrateBtn').style.display = 'inline-block';
}, 5000);


// Falling hearts function
function startHearts() {
  const heartContainer = document.createElement('div');
  heartContainer.style.position = 'absolute';
  heartContainer.style.top = 0;
  heartContainer.style.left = 0;
  heartContainer.style.width = '100%';
  heartContainer.style.height = '100%';
  heartContainer.style.zIndex = 1;
  document.body.appendChild(heartContainer);

  function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (3 + Math.random() * 2) + 's';
    heartContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }

  setInterval(createHeart, 300);
}


// Fireworks logic
function startFireworks() {
  const canvas = document.createElement('canvas');
  canvas.id = 'fireworks';
  canvas.style.position = 'absolute';
  canvas.style.top = 0;
  canvas.style.left = 0;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.zIndex = 0;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const fireworks = [];
  const particles = [];

  function Firework() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height;
    this.targetY = Math.random() * canvas.height / 2;
    this.speed = 4 + Math.random() * 2;
    this.radius = 2;
    this.color = `hsl(${Math.random() * 360}, 100%, 70%)`;
  }

  Firework.prototype.update = function() {
    this.y -= this.speed;
    if (this.y <= this.targetY) {
      for (let i = 0; i < 30; i++) {
        particles.push(new Particle(this.x, this.y, this.color));
      }
      return false;
    }
    return true;
  };

  Firework.prototype.draw = function() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  };

  function Particle(x, y, color) {
    this.x = x;
    this.y = y;
    this.angle = Math.random() * 2 * Math.PI;
    this.speed = Math.random() * 3 + 2;
    this.gravity = 0.05;
    this.alpha = 1;
    this.color = color;
  }

  Particle.prototype.update = function() {
    this.x += Math.cos(this.angle) * this.speed;
    this.y += Math.sin(this.angle) * this.speed + this.gravity;
    this.alpha -= 0.01;
    return this.alpha > 0;
  };

  Particle.prototype.draw = function() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  };

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.05) {
      fireworks.push(new Firework());
    }

    for (let i = fireworks.length - 1; i >= 0; i--) {
      if (!fireworks[i].update()) {
        fireworks.splice(i, 1);
      } else {
        fireworks[i].draw();
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      if (!particles[i].update()) {
        particles.splice(i, 1);
      } else {
        particles[i].draw();
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}
