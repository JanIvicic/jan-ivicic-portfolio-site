/* LANGUAGE */
const data = {
 sk:{
  title:"Ján Ivicic",
  subtitle:"Student · Leader · Creator · Event Manager · Developer · Animator"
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

function setLang(l){
 document.getElementById("title").innerText=data[l].title;
 document.getElementById("subtitle").innerText=data[l].subtitle;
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