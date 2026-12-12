"use strict"

const btn = document.getElementById("run-btn")
const container = document.getElementById("game-container")
const scorediplay = document.getElementById("score")

let score = 0

function moveButton() {
  const maxLeft = container.clientWidth - btn.offsetWidth
  const maxTop = container.clientHeight - btn.offsetHeight

  const left = Math.random() * maxLeft
  const top = Math.random() * maxTop

  btn.style.left = `${left}px`
  btn.style.top = `${top}px`
}

btn.addEventListener("mouseenter", moveButton)

btn.addEventListener("click", () => {
  score += 1
  scorediplay.textContent = `zebrane jażynki: ${score}`
  moveButton()
})