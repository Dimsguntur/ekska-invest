export interface Blog {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  imageUrl: string;
  thumbnailUrl: string;
  aiHint: string;
  date: string;
}

export interface Outlook {
  id: string;
  title: string;
  description: string;
  url: string;
  date: string;
}

export const blogData: Blog[] = [
  {
    id: '1',
    title: 'Memahami Siklus Pasar: Kunci Sukses Investasi Jangka Panjang',
    slug: 'memahami-siklus-pasar-kunci-sukses-investasi-jangka-panjang',
    description: 'Pelajari cara mengenali empat fase utama dalam siklus pasar saham—akumulasi, partisipasi publik, distribusi, dan kapitulasi—untuk membuat keputusan investasi yang lebih cerdas.',
    content: `
      <p>Dalam dunia investasi saham, pasar bergerak dalam siklus yang dapat diprediksi. Memahami siklus ini adalah salah satu kunci untuk memaksimalkan keuntungan dan meminimalkan risiko. Secara umum, ada empat fase utama dalam siklus pasar:</p>
      <ul>
        <li><strong>Fase 1: Akumulasi</strong> - Ini adalah fase "bottoming". Setelah pasar jatuh, investor cerdas mulai membeli saham dengan harga diskon, sementara sentimen publik masih negatif.</li>
        <li><strong>Fase 2: Partisipasi Publik (Markup)</strong> - Pasar mulai pulih. Berita positif bermunculan, dan investor ritel mulai ikut membeli, mendorong harga naik lebih tinggi.</li>
        <li><strong>Fase 3: Distribusi</strong> - Ini adalah puncak pasar. Para "smart money" yang membeli di fase akumulasi mulai menjual saham mereka kepada publik yang eforia. Volume perdagangan tinggi, tetapi harga mulai bergerak datar.</li>
        <li><strong>Fase 4: Kapitulasi (Markdown)</strong> - Harga mulai jatuh. Investor yang terlambat masuk mulai panik dan menjual rugi, mempercepat penurunan harga.</li>
      </ul>
      <p>Dengan mengenali di fase mana pasar saat ini berada, Anda dapat menyesuaikan strategi Anda—apakah akan membeli, menahan, atau menjual. Ini membantu Anda menghindari pembelian di puncak dan penjualan di dasar pasar.</p>
    `,
    imageUrl: 'https://picsum.photos/seed/blog1/1200/450',
    thumbnailUrl: 'https://picsum.photos/seed/blog1/400/300',
    aiHint: 'market cycle chart',
    date: '2025-10-20',
  },
  {
    id: '2',
    title: 'Analisis Fundamental vs Teknikal: Mana yang Tepat untuk Anda?',
    slug: 'analisis-fundamental-vs-teknikal-mana-yang-tepat-untuk-anda',
    description: 'Bingung memilih antara analisis fundamental dan teknikal? Artikel ini mengupas perbedaan, kelebihan, dan kekurangan keduanya untuk membantu Anda menemukan pendekatan yang sesuai.',
    content: `
      <p>Dua pendekatan paling populer dalam analisis saham adalah fundamental dan teknikal. Keduanya memiliki tujuan yang sama: mencari keuntungan. Namun, cara kerjanya sangat berbeda.</p>
      <h3>Analisis Fundamental</h3>
      <p>Fokus pada "nilai intrinsik" sebuah perusahaan. Analis fundamental mempelajari laporan keuangan (laba rugi, neraca), kesehatan industri, manajemen perusahaan, dan kondisi ekonomi makro. Tujuannya adalah membeli saham yang harganya di bawah nilai sebenarnya (undervalued).</p>
      <p><strong>Kelebihan:</strong> Cocok untuk investasi jangka panjang dan memberikan pemahaman mendalam tentang bisnis.</p>
      <p><strong>Kekurangan:</strong> Membutuhkan banyak waktu dan riset. Pasar bisa tetap irasional lebih lama dari yang Anda perkirakan.</p>

      <h3>Analisis Teknikal</h3>
      <p>Fokus pada data pasar, terutama harga dan volume. Analis teknikal menggunakan grafik dan indikator untuk mengidentifikasi pola dan tren yang bisa memprediksi pergerakan harga di masa depan. Mereka percaya semua informasi sudah tercermin dalam harga.</p>
      <p><strong>Kelebihan:</strong> Cepat, bisa diterapkan di berbagai instrumen, dan bagus untuk mengidentifikasi waktu masuk/keluar (timing).</p>
      <p><strong>Kekurangan:</strong> Bisa menghasilkan sinyal palsu dan tidak memberitahu Anda tentang "nilai" sebenarnya dari sebuah aset.</p>
      <p>Banyak investor sukses menggabungkan keduanya: menggunakan analisis fundamental untuk memilih perusahaan bagus dan analisis teknikal untuk menentukan waktu terbaik untuk membeli atau menjual.</p>
    `,
    imageUrl: 'https://picsum.photos/seed/blog2/1200/450',
    thumbnailUrl: 'https://picsum.photos/seed/blog2/400/300',
    aiHint: 'financial chart analysis',
    date: '2025-10-15',
  },
  {
    id: '3',
    title: 'Pentingnya Diversifikasi dalam Portofolio Investasi Saham',
    slug: 'pentingnya-diversifikasi-dalam-portofolio-investasi-saham',
    description: 'Jangan menaruh semua telur dalam satu keranjang. Pahami mengapa diversifikasi adalah strategi manajemen risiko paling fundamental yang harus diterapkan oleh setiap investor.',
    content: `
      <p>Prinsip "jangan menaruh semua telur dalam satu keranjang" adalah inti dari diversifikasi. Ini adalah strategi manajemen risiko yang bertujuan untuk mengurangi dampak buruk dari kinerja satu aset terhadap keseluruhan portofolio Anda.</p>
      <h3>Mengapa Diversifikasi Penting?</h3>
      <p>Pasar tidak dapat diprediksi. Saham atau sektor yang berkinerja baik hari ini mungkin akan jatuh besok. Jika seluruh modal Anda ada di satu saham saja, dan saham itu anjlok, seluruh investasi Anda akan menderita kerugian besar. Dengan menyebar investasi Anda ke berbagai saham, sektor, dan bahkan kelas aset yang berbeda, Anda mengurangi risiko tersebut.</p>
      <h3>Bagaimana Cara Melakukan Diversifikasi?</h3>
      <ul>
        <li><strong>Antar Saham:</strong> Miliki beberapa saham dari perusahaan yang berbeda.</li>
        <li><strong>Antar Sektor:</strong> Alokasikan investasi Anda ke berbagai sektor industri (misalnya: perbankan, konsumer, teknologi, energi). Sektor yang berbeda bereaksi secara berbeda terhadap kondisi ekonomi.</li>
        <li><strong>Antar Kelas Aset:</strong> Selain saham, pertimbangkan untuk memiliki aset lain seperti obligasi, properti, atau emas.</li>
      </ul>
      <p>Diversifikasi tidak menjamin keuntungan atau melindungi dari kerugian sepenuhnya, tetapi ini adalah cara paling teruji untuk membangun portofolio yang lebih tangguh dan stabil dalam jangka panjang.</p>
    `,
    imageUrl: 'https://picsum.photos/seed/blog3/1200/450',
    thumbnailUrl: 'https://picsum.photos/seed/blog3/400/300',
    aiHint: 'investment portfolio pie chart',
    date: '2025-10-10',
  },
];

export const outlookData: Outlook[] = [
  {
    id: '1',
    title: 'Outlook Saham JPFA - PT Japfa Comfeed Indonesia Tbk.',
    date: '2025-10-23',
    url: 'https://ik.imagekit.io/dimasguntur/my-porto-dimasguntur/OUTLOOK%20SAHAM%20JPFA.pdf',
    description: 'Analisis outlook untuk saham JPFA (PT Japfa Comfeed Indonesia Tbk.).'
  },
  {
    id: '2',
    title: 'Outlook Saham NCKL - Trimegah Bangun Persada Tbk.',
    date: '2025-08-02',
    url: 'https://ik.imagekit.io/dimasguntur/my-porto-dimasguntur/OUTLOOK%20SAHAM%20NCKL.pdf?updatedAt=1754135612294',
    description: 'Analisis outlook untuk saham NCKL (Trimegah Bangun Persada Tbk.).'
  },
  {
    id: '3',
    title: 'Analisis Outlook Saham Mingguan',
    date: '2025-07-28',
    url: 'https://ik.imagekit.io/dimasguntur/my-porto-dimasguntur/OUTLOOK%20SAHAM%2028072025.pdf?updatedAt=1753694144552',
    description: 'Analisis mendalam mengenai prospek pasar saham untuk minggu ini, mencakup saham-saham potensial dan sentimen pasar.'
  },
];
