const sections = document.querySelectorAll(".section, .gmp");

window.addEventListener("scroll", ()=>{
sections.forEach(sec=>{
let top = window.scrollY;
let offset = sec.offsetTop - 400;
let height = sec.offsetHeight;

if(top > offset && top < offset + height){
sec.style.opacity = 1;
sec.style.transform = "translateY(0)";
}
});
});

sections.forEach(sec=>{
sec.style.opacity = 0;
sec.style.transform = "translateY(50px)";
sec.style.transition = "1s";
});
