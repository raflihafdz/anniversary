const anniversaryDate = new Date("2025-04-17T00:00:00");

const counterEls = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};

const typedLetter = document.getElementById("typed-letter");
const heartLayer = document.querySelector(".floating-hearts");
const heartBtn = document.getElementById("heartBtn");
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseDialog = document.getElementById("surpriseDialog");
const closeDialog = document.getElementById("closeDialog");
const memoryMainImage = document.getElementById("memoryMainImage");
const memoryMonthLabel = document.getElementById("memoryMonthLabel");
const memoryCaption = document.getElementById("memoryCaption");
const memoryStrip = document.getElementById("memoryStrip");
const memoryDots = document.getElementById("memoryDots");
const memoryPrev = document.getElementById("memoryPrev");
const memoryNext = document.getElementById("memoryNext");

const letterText = `Our love story ini bb,

Waktu kamu pertama kali chat aku, sebelumnya aku sempet lihat SG kamu. Dalem hati aku langsung bilang, “ini Bude Shahnaz cakep bet ya.” Terus tiba-tiba kamu ngechat aku, aku langsung kaget, kayak… wah wah wah wahhh 😄

Abis itu kita mulai chatan. Di situ aku pelan-pelan coba kenal kamu, lihat sifat kamu gimana dan lain-lain. Walaupun sempet di-ghosting juga sih sama bb, hmmm 😌 Tapi pas kamu sempro aku karena ngucapin kamu, terus kita lanjut chat lagi, mungkin di situ kamu ngerasa “ini orang kaku banget ya.” Dan iya, emang waktu itu aku lagi magang + ngurus organisasi, lagi lumayan mumet, dan emang aku orangnya agak kaku juga wkwkwk.

Lanjut setelah magang, kita akhirnya ketemu. Jujur aku deg-degan banget bb. Apalagi jemputnya di toko, terus aku sempet bingung mau pake outfit apa wkwkwk. Saking gugupnya, aku sempet ke Alfa deket situ dulu buat beli minum, karena aku tau pasti bakal ketemu mama kamu 😄 Tapi pas udah ketemu, ternyata ya fine-fine aja, walaupun tetap deg-degan.

Terus kita first date… itu bener-bener dagdigdug banget sih. Sama cewek secantik iniii, waw banget 😄 Tapi di situ juga aku mulai mikir, “ini waktunya, ini saatnya aku serius.” Dari situ aku udah niatin.

Sampai akhirnya di tanggal 17 April. Sebenernya ada beberapa trigger dari chat kita malem sebelumnya, tapi di situ aku udah siap, walaupun aku tau kamu belum sepenuhnya siap waktu itu. Dan siangnya, 17 April… aku darderdorrr nembak kamu wkwkwk. Bener-bener confess, dan itu keringet dingin asli 😄

Di awal pacaran kita emang masih agak awkward, dan kamu juga masih kebayang masa lalu. Tapi aku tetap stay, tetap berusaha, dan pengen buktiin ke kamu kalau aku bisa jadi lebih baik dari yang sebelumnya.

Udah banyak banget yang kita lewatin bareng. Dari marah, bahagia, nangis, sampai momen-momen penting kayak sidang, tes profesi, lamaran kerja, dan lain-lain. Banyak banget prosesnya, tapi kita masih tetap bareng sampai sekarang.

Semoga ke depannya kita bisa terus bareng ya bb, sampai akhir.
Kayak kata lagu, “selaaaaaaaaaamanya… sampai kita tua, sampai jadi debu” 🤍

Love you bb bokem🤍`;

const memories = [
  { src: "1.jpg", title: "Bulan 1", caption: "Awal perjalanan kita dimulai di sini ✨" },
  { src: "2.jpg", title: "Bulan 2", caption: "Tawa kecil kita mulai jadi candu paling manis." },
  { src: "3.jpg", title: "Bulan 3", caption: "Momen sederhana, tapi rasanya selalu spesial." },
  { src: "4.jpg", title: "Bulan 4", caption: "Kamu bikin hari biasa jadi punya warna." },
  { src: "5.jpg", title: "Bulan 5", caption: "Kita belajar saling paham, saling jaga." },
  { src: "6.jpg", title: "Bulan 6", caption: "Setengah tahun, dan aku masih jatuh cinta." },
  { src: "7.jpg", title: "Bulan 7", caption: "Cerita kita makin banyak, hatiku makin yakin." },
  { src: "8.jpg", title: "Bulan 8", caption: "Di setiap foto, ada bahagia yang nggak dibuat-buat." },
  { src: "9.jpg", title: "Bulan 9", caption: "Kamu tetap jadi tempat ternyaman untuk pulang." },
  { src: "10.jpg", title: "Bulan 10", caption: "Makin lama, makin terasa: kamu adalah rumah." },
  { src: "11.jpg", title: "Bulan 11", caption: "Nyaris setahun, dan aku masih pilih kamu." },
  { src: "12.jpg", title: "Bulan 12", caption: "Satu tahun penuh cinta. Ini baru awal kita 💖" }
];

let activeMemoryIndex = 0;
let memoryAutoplay;

function updateCounter() {
  const now = new Date();
  const diff = now - anniversaryDate;

  if (diff < 0) return;

  const secondsTotal = Math.floor(diff / 1000);
  const days = Math.floor(secondsTotal / (60 * 60 * 24));
  const hours = Math.floor((secondsTotal % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((secondsTotal % (60 * 60)) / 60);
  const seconds = secondsTotal % 60;

  counterEls.days.textContent = days.toLocaleString("id-ID");
  counterEls.hours.textContent = String(hours).padStart(2, "0");
  counterEls.minutes.textContent = String(minutes).padStart(2, "0");
  counterEls.seconds.textContent = String(seconds).padStart(2, "0");
}

function createHeartBurst(count = 18) {
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = Math.random() > 0.5 ? "💖" : "💗";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.bottom = `${Math.random() * 25}px`;
    heart.style.animationDuration = `${5 + Math.random() * 3}s`;
    heart.style.fontSize = `${1 + Math.random() * 1.3}rem`;

    heartLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
  }
}

function typeLetter(text, speed = 32) {
  let i = 0;
  const timer = setInterval(() => {
    typedLetter.textContent += text.charAt(i);
    i += 1;

    if (i >= text.length) {
      clearInterval(timer);
    }
  }, speed);
}

function setupReveals() {
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function renderMemory(index) {
  activeMemoryIndex = (index + memories.length) % memories.length;
  const memory = memories[activeMemoryIndex];

  memoryMainImage.src = memory.src;
  memoryMainImage.alt = `Kenangan ${memory.title}`;
  memoryMonthLabel.textContent = memory.title;
  memoryCaption.textContent = memory.caption;

  document.querySelectorAll(".memory-thumb").forEach((thumb) => {
    thumb.classList.toggle("active", Number(thumb.dataset.index) === activeMemoryIndex);
  });

  document.querySelectorAll(".memory-dot").forEach((dot) => {
    dot.classList.toggle("active", Number(dot.dataset.index) === activeMemoryIndex);
  });

  const activeThumb = document.querySelector(`.memory-thumb[data-index=\"${activeMemoryIndex}\"]`);
  activeThumb?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
}

function setupMemoryJourney() {
  if (!memoryMainImage || !memoryStrip || !memoryDots) return;

  memories.forEach((memory, index) => {
    const dot = document.createElement("button");
    dot.className = "memory-dot";
    dot.dataset.index = String(index);
    dot.textContent = index + 1;
    dot.setAttribute("aria-label", `Pilih ${memory.title}`);
    dot.addEventListener("click", () => {
      renderMemory(index);
      createHeartBurst(8);
    });
    memoryDots.appendChild(dot);
  });

  memoryStrip.addEventListener("click", (event) => {
    const thumb = event.target.closest(".memory-thumb");
    if (!thumb) return;
    renderMemory(Number(thumb.dataset.index));
    createHeartBurst(6);
  });

  memoryPrev?.addEventListener("click", () => {
    renderMemory(activeMemoryIndex - 1);
  });

  memoryNext?.addEventListener("click", () => {
    renderMemory(activeMemoryIndex + 1);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") renderMemory(activeMemoryIndex - 1);
    if (event.key === "ArrowRight") renderMemory(activeMemoryIndex + 1);
  });

  renderMemory(0);

  memoryAutoplay = setInterval(() => {
    renderMemory(activeMemoryIndex + 1);
  }, 4500);

  memoryStrip.addEventListener("mouseenter", () => clearInterval(memoryAutoplay));
  memoryStrip.addEventListener("mouseleave", () => {
    memoryAutoplay = setInterval(() => renderMemory(activeMemoryIndex + 1), 4500);
  });
}

surpriseBtn.addEventListener("click", () => {
  if (typeof surpriseDialog.showModal === "function") {
    surpriseDialog.showModal();
  }
});

closeDialog.addEventListener("click", () => {
  surpriseDialog.close();
});

heartBtn.addEventListener("click", () => {
  createHeartBurst(25);
});

setInterval(updateCounter, 1000);
updateCounter();
typeLetter(letterText);
setupReveals();
createHeartBurst(12);
setupMemoryJourney();
