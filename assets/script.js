/* LANGUAGE */
const data = {
 sk:{
  title:"Ján Ivicic",
  subtitle:"🎓 Študent. 🚀 Líder. 🎨 Tvorca. 🎤 Event manažér. 🧑‍💻 Programátor. 🔥 Animátor."
 },
 en:{
  title:"Jan Ivicic",
  subtitle:"Student · Leader · Creator · Event Manager · Developer · Animator"
 },
 de:{
  title:"Jan Ivicic",
  subtitle:"Student · Leiter · Kreator · Event Manager · Entwickler · Animator"
 }
};

let curr_lang

function setLang(l){
 document.getElementById("title").innerText=data[l].title;
 document.getElementById("subtitle").innerText=data[l].subtitle;
 curr_lang = l;
}
setLang("sk");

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