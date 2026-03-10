const hearts = document.getElementById('hearts');
const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');
const note = document.getElementById('note');

let yesScale = 1;
const noMessages = [
  'กด NO ได้ แต่ปุ่ม YES จะใหญ่ขึ้นนะ',
  'ยังไม่ยอมอีก ปุ่ม YES โตขึ้นอีกแล้ว',
  'ใกล้เต็มจอแล้วนะ ลองกด YES ดูไหม',
  'ปุ่ม YES ใหญ่มากแล้วนะ',
  'ตอนนี้เหลือทางเลือกเดียวแล้ว... YES'
];

function spawnHeart() {
  const heart = document.createElement('span');
  heart.className = 'heart';
  heart.textContent = Math.random() > 0.4 ? '❤' : '♥';
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${18 + Math.random() * 26}px`;
  heart.style.animationDuration = `${4.8 + Math.random() * 3.8}s`;
  hearts.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9000);
}

for (let i = 0; i < 18; i += 1) {
  setTimeout(spawnHeart, i * 180);
}

setInterval(spawnHeart, 260);

yesButton.addEventListener('click', () => {
  window.location.href = './page1-yes.html';
});

noButton.addEventListener('click', () => {
  yesScale = Math.min(yesScale + 0.22, 2.6);
  yesButton.style.transform = `scale(${yesScale})`;
  note.textContent = noMessages[Math.min(Math.round((yesScale - 1) / 0.22) - 1, noMessages.length - 1)] || noMessages[noMessages.length - 1];
});
