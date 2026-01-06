let workTime = 25 * 60;
let breakTime = 5 * 60;
let time = workTime;
let isWork = true;
let interval = null;

const timeEl = document.getElementById("time");
const modeEl = document.getElementById("mode");

function updateDisplay() {
  const min = Math.floor(time / 60);
  const sec = time % 60;
  timeEl.innerText =
    `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function startTimer() {
  if (interval) return;

  interval = setInterval(() => {
    time--;
    updateDisplay();

    if (time <= 0) {
      isWork = !isWork;
      time = isWork ? workTime : breakTime;
      modeEl.innerText = isWork ? "Work Time" : "Break Time";
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(interval);
  interval = null;
}

function resetTimer() {
  pauseTimer();
  isWork = true;
  time = workTime;
  modeEl.innerText = "Work Time";
  updateDisplay();
}

updateDisplay();
