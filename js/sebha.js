let count = 0;

// Increase the counter
function increase() {
  count++;
  document.getElementById('counter').innerHTML = count;
  if (count>=33) {
    alert("plz change word");
    count=0;
  }
}

// Reset the counter
function resetCounter() {
  count = 0;
  document.getElementById('counter').innerHTML = count;
}

// Toggle dark/light mode
const toggleBtn = document.getElementById('modeToggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});
