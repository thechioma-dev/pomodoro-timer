'use strict';

//ELEMENTS
const pomodoro = document.querySelector('.pomodoro-btn');
const shortBreak = document.querySelector('.short-break-btn');
const longBreak = document.querySelector('.long-break-btn');
const labelTimer = document.querySelector('.timer-label');
const startButton = document.querySelector('.start-btn');
const stopButton = document.querySelector('.stop-btn');

//FUNCTIONS

let time;
let timer;
let defaultTime;

const displayTime = function (time) {
  const min = String(Math.trunc(time / 60)).padStart(2, 0);
  const sec = String(Math.trunc(time % 60)).padStart(2, 0);

  labelTimer.textContent = `${min}:${sec}`;
};

const changeTimer = function (newTime) {
  time = newTime;
  defaultTime = newTime;
  displayTime(time);
};

//EVENT LISTENERS
//TIMERS TO SELECT
pomodoro.addEventListener('click', function () {
  changeTimer(1500);
});

shortBreak.addEventListener('click', function () {
  changeTimer(60);
});

longBreak.addEventListener('click', function () {
  changeTimer(600);
});

//START COUNTDOWN
startButton.addEventListener('click', function () {
  //if timer  is already running, do nothing
  if (timer) return;

  timer = setInterval(() => {
    //stop when it reaches 0
    if (time <= 0) {
      clearInterval(timer);

      // reset
      timer = null;

      prompt('TIME UP');

      //reset back to original time
      time = defaultTime;
      displayTime(time);
      return;
    }
    time--;
    displayTime(time);
  }, 1000);
});

stopButton.addEventListener('click', function () {
  clearInterval(timer);

  timer = null;
});
