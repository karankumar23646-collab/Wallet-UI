const balance = document.getElementById("balance");

let count = 0;
let target = 24890;

const interval = setInterval(() => {
  count += 230;

  if (count >= target) {
    count = target;
    clearInterval(interval);
  }

  balance.textContent = "₹" + count.toLocaleString();
}, 30);