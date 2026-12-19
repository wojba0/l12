"use strict"

const btn = document.getElementById("run-btn")
const container = document.getElementById("game-container")
const scorediplay = document.getElementById("score")
const vegetableIcon = document.getElementById("vegetable-icon")

const vegetables = [
  {
    name: "Jeżyna",
    art: `<defs><linearGradient id="vegetable-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7d4aa8"/><stop offset=".55" stop-color="#4f2375"/><stop offset="1" stop-color="#28103d"/></linearGradient></defs>
      <path d="M60 24C48 11 34 10 24 16c10 8 18 16 36 8zM60 24c12-13 27-14 37-8-11 8-20 16-37 8z" fill="#55a63a"/>
      <circle cx="60" cy="45" r="16" fill="url(#vegetable-fill)" stroke="#32164a" stroke-width="2"/>
      <circle cx="42" cy="57" r="14" fill="url(#vegetable-fill)" stroke="#32164a" stroke-width="2"/>
      <circle cx="78" cy="57" r="14" fill="url(#vegetable-fill)" stroke="#32164a" stroke-width="2"/>
      <circle cx="60" cy="69" r="15" fill="url(#vegetable-fill)" stroke="#32164a" stroke-width="2"/>
      <circle cx="35" cy="78" r="12" fill="url(#vegetable-fill)" stroke="#32164a" stroke-width="2"/>
      <circle cx="85" cy="78" r="12" fill="url(#vegetable-fill)" stroke="#32164a" stroke-width="2"/>
      <circle cx="60" cy="91" r="13" fill="url(#vegetable-fill)" stroke="#32164a" stroke-width="2"/>`
  },
  {
    name: "Pomidor",
    art: `<defs><radialGradient id="vegetable-fill" cx=".35" cy=".25"><stop stop-color="#ff7770"/><stop offset="1" stop-color="#d71920"/></radialGradient></defs>
      <path d="M60 38c-9-8-19-8-29-2C12 47 17 81 27 106c7 19 20 34 33 34s26-15 33-34c10-25 15-59-4-70-10-6-20-6-29 2z" fill="url(#vegetable-fill)" stroke="#b9121b" stroke-width="3"/>
      <path d="M60 42c-3-15-16-19-27-15 9 2 15 9 17 17-12-8-24-5-30 2 14-3 24 3 31 9-5-1-11 0-16 4 10-1 18 2 25 7 7-5 15-8 25-7-5-4-11-5-16-4 7-6 17-12 31-9-6-7-18-10-30-2 2-8 8-15 17-17-11-4-24 0-27 15z" fill="#4f9f38" stroke="#397b29" stroke-width="2" stroke-linejoin="round"/>`
  },
  {
    name: "Brokuł",
    art: `<defs><linearGradient id="vegetable-fill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a8d75b"/><stop offset="1" stop-color="#65a832"/></linearGradient></defs>
      <path d="M46 81h28l9 55H37z" fill="#83b94a" stroke="#568b35" stroke-width="3" stroke-linejoin="round"/>
      <path d="M31 94c-16-1-25-14-20-27 3-8 10-12 19-12-5-15 6-29 21-27 5-16 28-18 37-4 17-4 30 12 23 27 15 5 19 25 7 37-9 10-22 11-35 6H31z" fill="url(#vegetable-fill)" stroke="#508e31" stroke-width="3"/>
      <circle cx="37" cy="51" r="13" fill="#a2d258"/><circle cx="64" cy="34" r="16" fill="#91c84b"/><circle cx="87" cy="52" r="15" fill="#a2d258"/><circle cx="23" cy="73" r="12" fill="#83bd42"/><circle cx="99" cy="75" r="12" fill="#83bd42"/>`
  }
]

let score = 0
let currentVegetableIndex = 0

function showVegetable(index) {
  const vegetable = vegetables[index]
  currentVegetableIndex = index
  vegetableIcon.innerHTML = vegetable.art
  vegetableIcon.setAttribute("aria-label", vegetable.name)
  btn.setAttribute("aria-label", `Zbierz: ${vegetable.name}`)
}

showVegetable(currentVegetableIndex)

function moveButton() {
  const maxLeft = container.clientWidth - btn.offsetWidth
  const maxTop = container.clientHeight - btn.offsetHeight
  btn.style.left = `${Math.random() * maxLeft}px`
  btn.style.top = `${Math.random() * maxTop}px`
}

btn.addEventListener("mouseenter", moveButton)

btn.addEventListener("click", () => {
  score += 1
  scorediplay.textContent = `zebrane jeżynki: ${score}`
  const nextIndex = Math.floor(Math.random() * vegetables.length)
  showVegetable(nextIndex)
  moveButton()
})
