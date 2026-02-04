const gallery = document.querySelector(".gallery");
let back = document.getElementById("back");
let next = document.getElementById("next");

gallery.addEventListener("wheel",(e)=>{
    e.preventDefault();
    gallery.style.scrollBehavior = "auto";
    gallery.scrollLeft = e.deltaY;
});

next.addEventListener("click",()=>{
    gallery.style.scrollBehavior = "smooth";
    gallery.scrollLeft += 900;
});
back.addEventListener("click",()=>{
    gallery.style.scrollBehavior = "smooth";
    gallery.scrollLeft -= 900;
})