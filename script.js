
let logo = document.querySelector('.Logo');
let aside = document.querySelector('aside');
let collapseBtn = document.querySelector('.collapse-btn button');
let navLinks = document.querySelectorAll('nav ul li a ');

collapseBtn.addEventListener('click', function() {

    aside.classList.toggle('collapsed');
    
})
