// Berita paling atas tampil besar, jadi taruh berita terbaru di urutan pertama.
// link: lokasi halaman berita, contoh "./sub-page/news/News-Audisi-Gen-2.html".
// Selama link masih kosong, tombol "Baca Selengkapnya" tidak ditampilkan.
const newsData = [
  {
    title: "MCFE akan segera umumkan rekrutmen staff dan Audisi Generasi 2!",
    date: "5 Agustus 2025",
    image: "./img/events/Dance.webp",
    summary: "MCFE membuka kesempatan bagi talenta muda dari Surabaya dan sekitarnya untuk bergabung menjadi bagian dari artis MCFE generasi 2. Persiapkan dirimu dan wujudkan mimpi!",
    link: "",
  },
  {
    title: "Comeback Setelah Hiatus, Nancy Siap Rilis Single Lagi",
    date: "28 Juli 2025",
    image: "./img/events/Composing.webp",
    summary: "Setelah masa hiatus lama, Nancy akan merilis lagu berjudul 'Better Life'. Lagu ini akan tersedia di semua platform streaming.",
    link: "",
  },
  {
    title: "Tampil Gebrakan Baru, Rasyiid Mulai Latihan Vokal & Rap",
    date: "15 Juli 2025",
    image: "./img/events/Mixer.webp",
    summary: "Founder MCFE, Rasyiid, mulai meranah ke dunia vokal dan rap setelah 3 tahun jadi produser musik. Motivasinya agar Rasyiid bisa punya single mandiri.",
    link: "",
  }
];

function newsHTML(news) {
  return `
    <img src="${news.image}" alt="${news.title}" class="news-image" />
    <div class="news-content">
      <h2 class="news-title">${news.title}</h2>
      <p class="news-date">${news.date}</p>
      <p class="news-summary">${news.summary}</p>
      ${news.link ? `<a href="${news.link}" class="read-more">Baca Selengkapnya →</a>` : ""}
    </div>
  `;
}

const [latest, ...others] = newsData;

document.getElementById("newsLatest").innerHTML =
  `<article class="news-featured">${newsHTML(latest)}</article>`;

document.getElementById("newsContainer").innerHTML = others
  .map((news) => `<article class="news-card">${newsHTML(news)}</article>`)
  .join("");

// Kalau baru ada satu berita, bagian "berita lainnya" disembunyikan
document.getElementById("newsMore").hidden = others.length === 0;
