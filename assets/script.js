/* Created by Ján Ivičič © 2026 */

/* LANGUAGE */
const data = {
  sk: {
    hero_name: "Ján Ivičič",
    hero_desc: "🎓 Študent. 🚀 Líder. 🎨 Tvorca. 🎤 Event manažér. 🧑‍💻 Programátor. 🔥 Animátor.",
    hero_scroll: "Nižšie nájdete viac",

    student_header: "🎓 Študent",
    student_desc: "Som študent osemročného gymnázia na Spojenej škole Svätej Rodinyv Bratislave, no škola je pre mňa len jedna časť toho, čomu sa venujem.",

    leader_header: "🚀 Líder",
    leader_desc: "Vediem tímy a sústredím sa na realné projekty.",

    contact_header: "Kontakt",
    contact_desc: "Neváhajte ma kontaktovať, ak chcete spolupracovať, prediskutovať nápady alebo sa len jednoducho pozdraviť! Poďme spolu vytvoriť niečo zmysluplné. 🚀",
    contact_credits: "Vytvoril Ján Ivičič. Všetky práva vyhradené. © 2026"
  },

  en: {
    hero_name: "Ján Ivičič",
    hero_desc: "🎓 Student. 🚀 Leader. 🎨 Creator. 🎤 Event manager. 🧑‍💻 Programmer. 🔥 Youth Leader.",
    hero_scroll: "Scroll to find more",

    contact_header: "Contact",
    contact_desc: "Feel free to reach out if you'd like to collaborate, discuss ideas, or simply say hi! Let's create something meaningful. 🚀",
    contact_credits: "Created by Ján Ivičič. All rights reserved. © 2026"
  },

  de: {
    hero_name: "Ján Ivičič",
    hero_desc: "🎓 Student. 🚀 Leader. 🎨 Schöpfer. 🎤 Event manager. 🧑‍💻 Entwickler. 🔥 Animator.",
    hero_scroll: "Scrollen Sie, um mehr zu finden",

    contact_header: "Kontakt",
    contact_desc: "Melde dich gerne, wenn du mit mir zusammenarbeiten, Ideen besprechen oder einfach nur Hallo sagen möchtest! Lasst uns gemeinsam etwas Sinnvolles erschaffen. 🚀",
    contact_credits: "Erstellt von Ján Ivičič. Alle Rechte vorbehalten. © 2026"
  }
};

let curr_lang;

function setLang(l) {
  curr_lang = l;

  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.dataset.lang;

    if (data[l] && data[l][key]) {
      el.textContent = data[l][key];
    }
  });
}
if (navigator.language.slice(0, 2) === "sk") {
  setLang("sk");
  setLangCustom("sk", "assets/flags/sk.svg");
} else if (navigator.language.slice(0, 2) === "de") {
  setLang("de");
  setLangCustom("de", "assets/flags/de.svg");
} else {
  setLang("en");
  setLangCustom("en", "assets/flags/en.svg");
}

/* SCROLL ANIMATION */
const sections=document.querySelectorAll("section");

const obs=new IntersectionObserver(e=>{
 e.forEach(x=>{
  if(x.isIntersecting) x.target.classList.add("active");
 });
},{threshold:0.25});

sections.forEach(s=>obs.observe(s));

/* PARALLAX */
window.addEventListener("scroll",()=>{
 let y=window.scrollY*0.08;
 document.querySelector(".parallax").style.setProperty("--y",y+"vh");
});

/* MODAL */
function openModal(title){
 document.getElementById("modal").style.display="flex";
 document.getElementById("modalTitle").innerText=title;
 document.getElementById("modalContent").innerHTML= document.getElementById(title).innerHTML;
}
function closeModal(){
 document.getElementById("modal").style.display="none";
}

/* LANG SELECT */
function toggleLang(){
  document.getElementById(curr_lang).style.display = "none";
  document.getElementById("langWrapper").classList.toggle("open");
}

function setLangCustom(lang, flag){
  document.getElementById(curr_lang).style.display = "flex";
  setLang(lang);

  document.getElementById("currentFlag").src = flag;

  document.getElementById("langWrapper").classList.remove("open");
}

window.addEventListener("click", (e)=>{
  const wrapper = document.getElementById("langWrapper");
  if(!wrapper.contains(e.target)){
    wrapper.classList.remove("open");
  }
});

/* SCROLL INDICATOR */
const indicator = document.querySelector(".scroll-indicator");

window.addEventListener("scroll", () => {
    const opacity = Math.max(0, 1 - window.scrollY / 200);
    indicator.style.opacity = opacity;
});