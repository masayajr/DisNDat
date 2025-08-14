const menuBtn = document.querySelector('.logo') 
const nav = document.querySelector('.navlinks') 

menuBtn.addEventListener("click", ()=> { 
    nav.classList.toggle("mobile-menu") 
}) 
