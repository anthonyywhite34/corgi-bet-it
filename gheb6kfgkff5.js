const burger3 = document.getElementById('burger3');
const nav3 = document.getElementById('nav3');
const close3 = document.getElementById('close3');
const overlay3 = document.getElementById('overlay3');
burger3.addEventListener('click', function() {
nav3.classList.add('active');
overlay3.classList.add('active');
});
close3.addEventListener('click', function() {
nav3.classList.remove('active');
overlay3.classList.remove('active');
});
overlay3.addEventListener('click', function() {
nav3.classList.remove('active');
overlay3.classList.remove('active');
});