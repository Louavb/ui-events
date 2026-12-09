/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}
// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)


// Stap 1: querySelector
// let scaleLink = document.querySelector...
let scaleLink = document.querySelector('a[href="#frontend"]')
// Stap 2: addEventListener
// scaleLink.addEventListener...
scaleLink.addEventListener('click', scaleHandler)
// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...
function scaleHandler() {
  scaleLink.classList.toggle('scale')
}
// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
scaleLink.addEventListener('animationend', scaleHandler)


// Stap 1: querySelector
let andLink = document.querySelector('a[href="#and"]')

// Stap 2: addEventListener
andLink.addEventListener('click', andHandler)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function andHandler() {
  andLink.classList.toggle('and')
}
andLink.addEventListener('animationend', andHandler)


// Stap 1: querySelector
let dblclick = document.querySelector('a[href="#development"]')

// Stap 2: addEventListener
dblclick.addEventListener('dblclick', developmentHandler)
// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function developmentHandler() {
  dblclick.classList.toggle('shake')
}
dblclick.addEventListener('animationend', developmentHandler)


// Stap 1: querySelector
let fix = document.querySelector('a[href="#fix"]')

// Stap 2: addEventListener
fix.addEventListener('mouseover', fixButton)

function fixButton() {
  fix.textContent = 'Herro'

  setTimeout(() => {
    fix.textContent = "Fix";
  }, 1000);
}

// Stap 1: querySelector
let the = document.querySelector('a[href="#the"]')
// Stap 2: addEventListener
the.addEventListener('mouseout', theButton)
// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function theButton() {
  the.classList.toggle('rotate')
}

the.addEventListener('animationend', theButton)