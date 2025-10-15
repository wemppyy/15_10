let ball = document.getElementById('ball');

document.body.addEventListener('click', function (event) {
    ball.style.left = event.clientX + 'px';
    ball.style.top = event.clientY + 'px';
})