modal = document.getElementById("modal");
open = document.getElementById("open");
close = document.getElementById("close");

open.addEventListener('click', () => {
    modal.classList.add("active");
})

close.addEventListener('click', () => {
    modal.classList.remove("active");
})