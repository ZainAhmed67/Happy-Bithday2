const ribbonContainer = document.querySelector('.ribbons');

const colors = ["#f06292", "#9575cd", "#4dd0e1", "#81c784", "#fff176", "#ff8a65"];

function createRibbon() {
  const ribbon = document.createElement('div');
  ribbon.classList.add('ribbon');
  ribbon.style.left = Math.random() * 100 + 'vw';
  ribbon.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
  ribbon.style.animationDuration = 3 + Math.random() * 2 + 's';
  ribbon.style.animationDelay = '0s';
  ribbonContainer.appendChild(ribbon);

  setTimeout(() => {
    ribbon.remove();
  }, 6000);
}

setInterval(() => {
  createRibbon();
}, 300);
