(function () {
  const countdownEl = document.getElementById("countdown");
  if (countdownEl) {
    const targetTime = new Date(countdownEl.dataset.target).getTime();

    function pad(num) {
      return String(num).padStart(2, "0");
    }

    function render() {
      if (Number.isNaN(targetTime)) {
        countdownEl.innerHTML =
          '<div class="time-box" style="grid-column: 1 / -1;">Неверная дата</div>';
        return;
      }

      const diff = targetTime - Date.now();
      if (diff <= 0) {
        countdownEl.innerHTML =
          '<div class="time-box" style="grid-column: 1 / -1;">Этот день настал!</div>';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      countdownEl.innerHTML = `
        <div class="time-box">
          <span class="time-value">${days}</span>
          <span class="time-label">дней</span>
        </div>
        <div class="time-box">
          <span class="time-value">${pad(hours)}</span>
          <span class="time-label">часов</span>
        </div>
        <div class="time-box">
          <span class="time-value">${pad(minutes)}</span>
          <span class="time-label">минут</span>
        </div>
        <div class="time-box">
          <span class="time-value">${pad(seconds)}</span>
          <span class="time-label">секунд</span>
        </div>
      `;
    }

    render();
    setInterval(render, 1000);
  }
})();