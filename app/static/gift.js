function openGift() {
const gift = document.getElementById('gift');
const message = document.getElementById('message');


gift.classList.add('open');


setTimeout(() => {
message.style.display = 'block';
}, 1000);
}