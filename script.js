"use strict";

const c = document.getElementById("display");
const ctx = c.getContext("2d");

// LEVEL
const platforms = [
  [0, 300, 5, 300],
  [235, 300, 5, 300],
  [0, 30, 240, 30],
  [50, 70, 25, 40],
  [30, 70, 20, 10],
  [50, 120, 25, 10],
  [50, 120, 10, 50],
  [150, 100, 50, 7],
  [193, 100, 7, 100],
  [150, 70, 7, 70],
  [175, 150, 15, 4],
  [130, 190, 5, 10],
  [200, 50, 40, 20],
  [20, 180, 40, 5],
  [40, 195, 5, 35],
  [15, 195, 5, 20],
  [0, 230, 10, 10],
  [195, 200, 20, 20],
  [230, 230, 10, 10],
];

// CONSTANTS
const playerWidth = 20;
const gravity = 0.4;
const jumpForce = 6.2;
const xSpeed = 2.5;
const fps = 60;

// PLAYER VARS
let x = 18;
let y = 120;
let xV = 0;
let yV = 0;
let prevX = x;
let prevY = y;
let isTouchingGround = false;

const drawPlayer = function () {
  ctx.fillStyle = "lightgreen";
  ctx.fillRect(
    Math.round(x - playerWidth / 2),
    Math.round(240 - y - playerWidth / 2),
    playerWidth,
    playerWidth,
  );
};

const drawPlatform = function (p) {
  ctx.fillStyle = "white";
  ctx.fillRect(
    Math.round(p[0]),
    Math.round(240 - p[1]),
    Math.round(p[2]),
    Math.round(p[3]),
  );
};
const renderLevel = function () {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, 240, 240);
  for (let platform of platforms) drawPlatform(platform);
};

const handleCollisionY = function () {
  for (let platform of platforms) {
    if (
      Math.abs(y - (platform[1] - platform[3] / 2)) <
      playerWidth / 2 + platform[3] / 2
    ) {
      if (
        Math.abs(x - (platform[0] + platform[2] / 2)) <
        playerWidth / 2 + platform[2] / 2
      ) {
        if (prevY > platform[1]) y = platform[1] + playerWidth / 2;

        if (prevY < platform[1])
          y = platform[1] - platform[3] - playerWidth / 2;

        yV = 0;
      }
    }
  }
};
const handleCollisionX = function () {
  for (let platform of platforms) {
    if (
      Math.abs(y - (platform[1] - platform[3] / 2)) <
      playerWidth / 2 + platform[3] / 2
    ) {
      if (
        Math.abs(x - (platform[0] + platform[2] / 2)) <
        playerWidth / 2 + platform[2] / 2
      ) {
        if (prevX > platform[0])
          x = platform[0] + platform[2] + playerWidth / 2;

        if (prevX < platform[0]) x = platform[0] - playerWidth / 2;

        xV = 0;
      }
    }
  }
};
const checkIfTouchingGround = function () {
  y -= 1;

  for (let platform of platforms) {
    if (
      Math.abs(y - (platform[1] - platform[3] / 2)) <
      playerWidth / 2 + platform[3] / 2
    ) {
      if (
        Math.abs(x - (platform[0] + platform[2] / 2)) <
        playerWidth / 2 + platform[2] / 2
      ) {
        if (prevY > platform[1]) {
          isTouchingGround = true;
          y += 1;

          return;
        }
      }
    }
  }
  y += 1;
  isTouchingGround = false;
};

let pressedKeys = {};
window.addEventListener("keydown", (e) => {
  pressedKeys[e.key] = true;
});
window.addEventListener("keyup", (e) => {
  pressedKeys[e.key] = false;
});
setInterval(function () {
  prevY = y;
  prevX = x;
  yV -= gravity;

  checkIfTouchingGround();

  if (pressedKeys["ArrowUp"] && isTouchingGround) yV = jumpForce;
  if (pressedKeys["ArrowRight"]) xV = xSpeed;
  if (pressedKeys["ArrowLeft"]) xV = -xSpeed;
  if (
    (pressedKeys["ArrowRight"] && pressedKeys["ArrowLeft"]) ||
    !(pressedKeys["ArrowRight"] || pressedKeys["ArrowLeft"])
  )
    xV = 0;

  y += yV;
  handleCollisionY();

  x += xV;
  handleCollisionX();

  renderLevel();

  drawPlayer();
}, 1000 / fps);
