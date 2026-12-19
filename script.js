"use strict"

const btn = document.getElementById("run-btn")
const container = document.getElementById("game-container")
const scorediplay = document.getElementById("score")
const vegetableIcon = document.getElementById("vegetable-icon")
const vegetableLabel = btn.querySelector(".run-label")

const vegetables = [
  {
    name: "Marchewka",
    art: `<defs><linearGradient id="vegetable-fill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffb347"/><stop offset=".55" stop-color="#ff7f32"/><stop offset="1" stop-color="#e85d04"/></linearGradient></defs>
      <path d="M60 42C35 42 21 51 24 72c3 22 19 56 36 70 17-14 33-48 36-70 3-21-11-30-36-30z" fill="url(#vegetable-fill)" stroke="#d95f00" stroke-width="3"/>
      <path d="M37 76c9 5 37 5 46 0M41 95c7 4 31 4 38 0M48 112c5 3 19 3 24 0" fill="none" stroke="#df6411" stroke-width="4" stroke-linecap="round" opacity=".7"/>
      <path d="M60 45C52 27 43 16 30 9c-1 16 7 29 30 36z" fill="#4f9f2f"/><path d="M60 45C60 24 66 10 77 4c7 15 1 31-17 41z" fill="#70b83b"/><path d="M60 45c12-16 27-22 43-19-7 15-20 24-43 19z" fill="#61a933"/><path d="M61 44c-1-10-2-19-1-28" fill="none" stroke="#397a24" stroke-width="3" stroke-linecap="round"/>`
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
  },
  {
    name: "Bakłażan",
    art: `<defs><linearGradient id="vegetable-fill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#9d71c6"/><stop offset=".5" stop-color="#713a9b"/><stop offset="1" stop-color="#452260"/></linearGradient></defs>
      <path d="M55 39c-23-8-38 6-37 29 2 31 26 67 49 69 21 2 38-28 37-52-1-21-15-39-36-43-5-1-9-2-13-3z" fill="url(#vegetable-fill)" stroke="#47265f" stroke-width="3"/>
      <path d="M55 43c-12-13-7-29 3-37 1 12 5 18 10 24 7-15 19-19 31-16-10 8-14 16-14 25 9-7 20-6 28-1-13 3-23 10-30 18-7-7-17-11-28-13z" fill="#60a83b" stroke="#43802b" stroke-width="3" stroke-linejoin="round"/>
      <path d="M39 61c-7 9-7 21-1 31" fill="none" stroke="#c6a9df" stroke-width="4" stroke-linecap="round" opacity=".6"/>`
  },
  {
    name: "Papryka",
    art: `<defs><linearGradient id="vegetable-fill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff7865"/><stop offset=".55" stop-color="#ed3026"/><stop offset="1" stop-color="#b91519"/></linearGradient></defs>
      <path d="M55 39c-9-8-21-7-29 1-10 10-13 28-10 48 4 27 18 48 31 48 8 0 11-8 14-17 3 9 7 17 15 17 13 0 27-21 31-48 3-20 0-38-10-48-8-8-20-9-29-1-4 4-9 4-13 0z" fill="url(#vegetable-fill)" stroke="#b51d20" stroke-width="3"/>
      <path d="M60 43c-3-12-1-26 8-36 4 13 3 22-1 31 8-7 17-9 27-6-11 4-18 10-23 18" fill="#559a37" stroke="#39752b" stroke-width="3" stroke-linejoin="round"/>
      <path d="M38 61c-6 14-4 39 3 51M60 61c-2 16-1 42 1 55M82 61c6 14 4 39-3 51" fill="none" stroke="#ff9b72" stroke-width="3" stroke-linecap="round" opacity=".6"/>`
  }
]

let score = 0
let currentVegetableIndex = 0

function showVegetable(index) {
  const vegetable = vegetables[index]
  currentVegetableIndex = index
  vegetableIcon.innerHTML = vegetable.art
  vegetableIcon.setAttribute("aria-label", vegetable.name)
  vegetableLabel.textContent = vegetable.name
  btn.setAttribute("aria-label", `Zbierz: ${vegetable.name}`)
}

showVegetable(currentVegetableIndex)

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
  const nextIndex = Math.floor(Math.random() * (vegetables.length - 1))
  showVegetable(nextIndex >= currentVegetableIndex ? nextIndex + 1 : nextIndex)
  moveButton()
})