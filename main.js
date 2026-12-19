/* ===== Splash (only if exists) ===== */
window.addEventListener('load', () => {
  const splash = document.getElementById('splash');
  if (splash) {
    setTimeout(() => splash.classList.add('slide-up'), 2000);
  }
});

/* ===== Reviews Slider ===== */
const reviews = [
  { text: '"Pratima ma\'am ke padhane ka tarika bahut accha hai. Accountancy ke concepts clear ho gaye aur marks 45 se 90+ ho gaye!"', name: 'Rahul Sharma', role: 'Class 12 Commerce Student' },
  { text: '"B.Com Honours ke subjects ke liye best coaching. Har doubt clear hota hai aur regular tests se confidence badhta hai."', name: 'Priya Verma', role: 'B.Com Honours Student' },
  { text: '"Mere bete ki Accountancy aur Business Studies mein bahut improvement hui. Personal attention milta hai har student ko."', name: 'Mrs. Anita Singh', role: 'Parent' },
  { text: '"Board exam se pehle test series aur revision notes ne bahut madad ki. Thank you Pratima ma\'am!"', name: 'Aman Gupta', role: 'Class 12 Student' }
];
let rIndex = 0;
const dotsContainer = document.getElementById('dots');
if (dotsContainer) {
  reviews.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => showReview(i);
    dotsContainer.appendChild(d);
  });
  setInterval(() => showReview((rIndex + 1) % reviews.length), 5000);
}
function showReview(i) {
  rIndex = i;
  document.getElementById('reviewText').textContent = reviews[i].text;
  document.getElementById('reviewName').textContent = '— ' + reviews[i].name;
  document.getElementById('reviewRole').textContent = reviews[i].role;
  document.querySelectorAll('.dot').forEach((d, idx) => d.classList.toggle('active', idx === i));
}

/* ===== Admission Form -> WhatsApp ===== */
const admissionForm = document.getElementById('admissionForm');
if (admissionForm) {
  admissionForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('sName').value;
    const parent = document.getElementById('pName').value;
    const phone = document.getElementById('phone').value;
    const cls = document.getElementById('sClass').value;
    const subject = document.getElementById('subject').value;
    const msg = document.getElementById('message').value;

    const text = `*NEW ADMISSION ENQUIRY - NAVIKAR TUITION*%0A%0A` +
      `👤 Student: ${name}%0A` +
      `👨‍👩‍👦 Parent: ${parent}%0A` +
      `📞 Mobile: ${phone}%0A` +
      `🎓 Course: ${cls}%0A` +
      `📚 Subject: ${subject || 'N/A'}%0A` +
      `📝 Message: ${msg || 'N/A'}`;

    window.open(`https://wa.me/919836194124?text=${text}`, '_blank');
    alert('✅ Form submit ho gaya! WhatsApp par details bhej di gayi hain.');
  });
}

/* ===== AI Chatbot ===== */
function toggleChat() {
  document.getElementById('chatBox').classList.toggle('open');
}
function sendMsg() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  addMsg(text, 'user');
  input.value = '';
  setTimeout(() => botReply(text.toLowerCase()), 600);
}
function addMsg(text, type) {
  const body = document.getElementById('chatBody');
  const div = document.createElement('div');
  div.className = 'msg ' + type;
  div.textContent = text;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}
function botReply(q) {
  let reply = "Iske baare mein adhik jankari ke liye WhatsApp (+91 98361 94124) ya Call karein. 📞";
  if (q.includes('fee') || q.includes('fees') || q.includes('charge') || q.includes('paisa')) {
    reply = "Fees course aur class ke hisaab se alag-alag hai. Exact fees jaanne ke liye WhatsApp (+91 98361 94124) par message karein ya call karein. 💰";
  } else if (q.includes('course') || q.includes('subject') || q.includes('padha') || q.includes('class')) {
    reply = "Hum Class 11 & 12 Commerce aur B.Com (Honours & General) padhate hain — Accountancy, Business Studies, Economics, Statistics aur college-level subjects. 📚";
  } else if (q.includes('time') || q.includes('timing') || q.includes('batch') || q.includes('open')) {
    reply = "Hum Monday se Sunday, 9:00 AM se 9:00 PM tak open rehte hain. ⏰";
  } else if (q.includes('admission') || q.includes('join') || q.includes('form') || q.includes('enroll')) {
    reply = "Admission ke liye 'Admission' page par form bharein, ya WhatsApp/Call karein. 📝";
  } else if (q.includes('teacher') || q.includes('pratima') || q.includes('jaiswal') || q.includes('kaun')) {
    reply = "Pratima Jaiswal ji Navikar Tuition Centre ki founder aur commerce teacher hain, 15+ saal ke experience ke saath. 👩‍🏫";
  } else if (q.includes('address') || q.includes('location') || q.includes('kaha') || q.includes('jyangra')) {
    reply = "Humara address: Jyangra, opposite Milan Mandir, near Ma Kali Laundry, Kolkata – 700059. 📍";
  } else if (q.includes('hi') || q.includes('hello') || q.includes('namaste')) {
    reply = "Namaste! 🙏 Kaise help kar sakta hoon?";
  }
  addMsg(reply, 'bot');
}