
const img1 = document.querySelector('.img1');

const img2 = document.querySelectorAll('.img2');

const close = document.querySelector('#close');

const closedivision = document.querySelector('.imgp');

Array.from(img2).forEach(function(item , index){
    img2.item(index).addEventListener('click',() => {img1.setAttribute('src',item.src);
    closedivision.style.display = "block"});
});

  
close.addEventListener('click',() => closedivision.style.display = "none");