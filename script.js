document.addEventListener("DOMContentLoaded", function () {

  const toggleBtn = document.getElementById("langToggle");
  let currentLang = localStorage.getItem("lang") || "en";

  const translations = {
    en: {
      navHome: "Home",
      navLearn: "Learn",
      navAbout: "About",
      navResources: "Resources",
      navContact: "Contact",

      heroTitle: "Think Clearly. Decide Wisely.",
      heroDesc: "Because information is everywhere. Clarity is rare.",
      heroButton: "Why MindForge?",

      whatTitle: "What Is Critical Thinking?",
      whatDesc: "Critical thinking is the ability to analyze information objectively, question assumptions, and form conclusions based on logic rather than emotion.",
      point1: "Analyze information before reacting",
      point2: "Separate fact from opinion",
      point3: "Recognize cognitive bias",
      point4: "Make evidence-based decisions",

      emotionTitle: "Emotion",
      emotionDesc: "Fast, instinctive, reactive.",
      criticalTitle: "Critical Thinking",
      criticalDesc: "Slow, analytical, structured.",
      infoTitle: "Information",
      infoDesc: "Abundant, noisy, overwhelming.",

      whyTitle: "Why Critical Thinking Matters",
      whyDesc: "In a world flooded with information, clarity becomes your advantage.",

      whyCard1Title: "Think Critically",
      whyCard1Desc: "Filter information before reacting. Analyze before accepting.",
      whyCard2Title: "Stay Rational",
      whyCard2Desc: "Separate emotion from evidence. Question assumptions calmly.",
      whyCard3Title: "Decide Wisely",
      whyCard3Desc: "Make decisions based on logic, not impulse.",

      exploreBtn: "Explore the Platform",

      footerHelp: "Help Us Improve",
      footerSuggest: "Suggest a Topic",
      footerReport: "Report Bias Example",
      footerFeedback: "Give Platform Feedback",
      footerPartner: "Partner With Us",

      footerResources: "Resources",
      footerEducators: "For Educators",
      footerStudents: "For Students",
      footerLibrary: "Research Library",
      footerContact: "Contact",

      newsletterTitle: "Contribute to Clearer Thinking",
      emailPlaceholder: "Enter your email",
      newsletterBtn: "Stay Informed",
      footerCopyright: "© 2026 MindForge. Think Clearly.",

      learnHeroTitle: "Master the Art of Critical Thinking",
      learnHeroDesc: "Structured lessons designed to sharpen your logic, challenge assumptions, and strengthen decision-making skills.",

      lfTitle: "Logical Fallacies",
      lfDesc: "Identify flawed reasoning patterns and protect yourself from manipulation tactics.",

      cbTitle: "Cognitive Biases",
      cbDesc: "Understand mental shortcuts that distort your perception and influence decisions.",

      mlTitle: "Media Literacy",
      mlDesc: "Evaluate information critically in the digital age and separate fact from noise.",

      startLearning: "Start Learning",

      howTitle: "How It Works",
      howDesc: "A structured path to becoming a clearer thinker.",

      step1Title: "1. Learn the Concept",
      step1Desc: "Understand theory with practical explanations.",
      step2Title: "2. Analyze Real Cases",
      step2Desc: "Apply logic to real-world scenarios.",
      step3Title: "3. Test Your Thinking",
      step3Desc: "Take quizzes and challenge your reasoning skills.",

      lfTitle: "Logical Fallacies",
      lfDesc: "Learn to identify flawed reasoning and protect yourself from manipulation.",
      lfIntroTitle: "What Is a Logical Fallacy?",
      lfIntroDesc: "A logical fallacy is an error in reasoning that weakens an argument. It may appear convincing, but it lacks sound logic.",

      lf1: "Attacking the person instead of the argument.",
      lf2: "Misrepresenting someone’s argument to make it easier to attack.",
      lf3: "Presenting only two options when more exist.",
      lf4: "Assuming one step will lead to extreme consequences.",
      lf5: "Claiming something is true because an authority says so.",
      lf6: "Assuming something is true because many people believe it.",

      lfTitle1: "Ad Hominem",
      lfTitle2: "Straw Man",
      lfTitle3: "False Dilemma",
      lfTitle4: "Slippery Slope",
      lfTitle5: "Appeal to Authority",
      lfTitle6: "Bandwagon",

      prevLabel: "← Previous",
      prevIntro: "Introduction",
      nextLabel: "Next →",
      nextBias: "Cognitive Biases",

      cbHeroTitle: "Cognitive Biases",
      cbHeroDesc: "Your brain is powerful, but not neutral. Cognitive biases are mental shortcuts that can distort judgment.",

      cb1Title: "Confirmation Bias",
      cb1Desc: "Favoring information that confirms your existing beliefs.",

      cb2Title: "Anchoring Bias",
      cb2Desc: "Relying too heavily on the first piece of information you receive.",

      cb3Title: "Availability Heuristic",
      cb3Desc: "Judging probability based on how easily examples come to mind.",

      cb4Title: "Overconfidence Bias",
      cb4Desc: "Overestimating your knowledge or ability.",

      cb5Title: "Halo Effect",
      cb5Desc: "Letting one positive trait influence overall perception.",

      cb6Title: "Bandwagon Effect",
      cb6Desc: "Believing something because many others do.",

      prevLabel: "← Previous",
      nextLabel: "Next →",
      prevFallacies: "Logical Fallacies",
      nextMedia: "Media Literacy",

      mlHeroTitle: "Media Literacy",
      mlHeroDesc: "In a world flooded with information, clarity is power. Learn to evaluate sources, detect manipulation, and think independently.",

      ml1Title: "Source Evaluation",
      ml1Desc: "Check credibility, authority, and evidence behind information.",

      ml2Title: "Detecting Misinformation",
      ml2Desc: "Recognize false claims, fake news, and emotional manipulation.",

      ml3Title: "Headline Bias",
      ml3Desc: "Understand how wording influences perception before facts are read.",

      ml4Title: "Algorithm Awareness",
      ml4Desc: "Know how social platforms curate what you see.",

      ml5Title: "Fact vs Opinion",
      ml5Desc: "Separate objective data from subjective interpretation.",

      ml6Title: "Context Matters",
      ml6Desc: "Information without context can mislead and distort reality.",

      prevBias: "Cognitive Biases",
      courseComplete: "Course Complete",

      quizQuestionLabel: "Question",
      quizLoading: "Loading question...",
      quizNext: "Next",

      aboutHeroTitle: "Building Clear Minds in a Noisy World",
      aboutHeroDesc: "MindForge is a modern learning platform designed to help individuals think critically, challenge assumptions, and navigate information with confidence.",

      aboutMissionTitle: "Our Mission",
      aboutMissionDesc: "To empower people with structured thinking frameworks that improve decision-making in everyday life.",

      aboutWhyTitle: "Why It Matters",
      aboutWhyDesc: "In the age of algorithms, misinformation, and cognitive overload, clarity has become a competitive advantage.",

      aboutApproachTitle: "Our Approach",
      aboutApproachDesc: "We combine logic, psychology, and media literacy into simple, practical modules designed for real-world use.",

      aboutCoreTitle: "Core Principles",

      value1: "Clarity Over Noise",
      value2: "Logic Over Emotion",
      value3: "Evidence Over Opinion",
      value4: "Reflection Over Reaction",

      aboutCtaTitle: "Ready to Think Differently?",
      aboutCtaBtn: "Start Learning",

      resourcesHeroTitle: "Curated Resources for Independent Thinkers",
      resourcesHeroDesc: "Expand your knowledge with carefully selected materials designed to strengthen analytical and critical reasoning skills.",

      resourcesReadingTitle: "📚 Recommended Reading",
      resourcesFrameworkTitle: "🧠 Research & Frameworks",
      resourcesToolsTitle: "🛠 Practical Tools",

      book1: "Thinking, Fast and Slow — Daniel Kahneman",
      book2: "The Demon-Haunted World — Carl Sagan",
      book3: "Factfulness — Hans Rosling",

      framework1: "Bloom’s Taxonomy",
      framework2: "Cognitive Bias Codex",
      framework3: "CRAAP Test (Source Evaluation)",

      tool1: "Fact-checking checklist",
      tool2: "Argument structure template",
      tool3: "Bias self-assessment sheet",

      contactHeroTitle: "Let’s Build Clearer Thinking Together",
      contactHeroDesc: "Whether you're an educator, student, or organization, we’re open to collaboration and feedback.",

      contactGetTitle: "Get in Touch",
      contactGetDesc: "MindForge is designed to empower better thinking. If you have ideas, feedback, or partnership inquiries, we’d love to hear from you.",
      contactLocation: "Location: Digital Platform",

      contactName: "Your Name",
      contactEmail: "Your Email",
      contactMessage: "Your Message",
      contactBtn: "Send Message",

    },

    id: {
      navHome: "Beranda",
      navLearn: "Belajar",
      navAbout: "Tentang",
      navResources: "Sumber",
      navContact: "Kontak",

      heroTitle: "Berpikir Jernih. Putuskan dengan Bijak.",
      heroDesc: "Karena informasi ada di mana-mana. Kejernihan itu langka.",
      heroButton: "Mengapa MindForge?",

      whatTitle: "Apa Itu Berpikir Kritis?",
      whatDesc: "Berpikir kritis adalah kemampuan untuk menganalisis informasi secara objektif, mempertanyakan asumsi, dan membentuk kesimpulan berdasarkan logika, bukan emosi.",
      point1: "Analisis informasi sebelum bereaksi",
      point2: "Pisahkan fakta dari opini",
      point3: "Kenali bias kognitif",
      point4: "Ambil keputusan berbasis bukti",

      emotionTitle: "Emosi",
      emotionDesc: "Cepat, naluriah, reaktif.",
      criticalTitle: "Berpikir Kritis",
      criticalDesc: "Lambat, analitis, terstruktur.",
      infoTitle: "Informasi",
      infoDesc: "Melimpah, bising, membingungkan.",

      whyTitle: "Mengapa Berpikir Kritis Itu Penting",
      whyDesc: "Di dunia yang dipenuhi informasi, kejernihan menjadi keunggulan Anda.",

      whyCard1Title: "Berpikir Kritis",
      whyCard1Desc: "Saring informasi sebelum bereaksi. Analisis sebelum menerima.",
      whyCard2Title: "Tetap Rasional",
      whyCard2Desc: "Pisahkan emosi dari bukti. Pertanyakan asumsi dengan tenang.",
      whyCard3Title: "Putuskan dengan Bijak",
      whyCard3Desc: "Ambil keputusan berdasarkan logika, bukan impuls.",

      exploreBtn: "Jelajahi Platform",

      footerHelp: "Bantu Kami Berkembang",
      footerSuggest: "Sarankan Topik",
      footerReport: "Laporkan Contoh Bias",
      footerFeedback: "Berikan Masukan Platform",
      footerPartner: "Bermitra dengan Kami",

      footerResources: "Sumber",
      footerEducators: "Untuk Pendidik",
      footerStudents: "Untuk Pelajar",
      footerLibrary: "Perpustakaan Riset",
      footerContact: "Kontak",

      newsletterTitle: "Berkontribusi untuk Pikiran yang Lebih Jernih",
      emailPlaceholder: "Masukkan email Anda",
      newsletterBtn: "Tetap Terhubung",
      footerCopyright: "© 2026 MindForge. Berpikir Jernih.",

      learnHeroTitle: "Kuasai Seni Berpikir Kritis",
      learnHeroDesc: "Materi terstruktur untuk mempertajam logika, menantang asumsi, dan memperkuat kemampuan pengambilan keputusan.",

      lfTitle: "Kesalahan Logika",
      lfDesc: "Identifikasi pola penalaran yang keliru dan lindungi diri dari manipulasi.",

      cbTitle: "Kecenderungan Kognitif",
      cbDesc: "Pahami jalan pintas mental yang dapat mendistorsi persepsi dan keputusan.",

      mlTitle: "Literasi Media",
      mlDesc: "Evaluasi informasi secara kritis di era digital dan pisahkan fakta dari kebisingan.",

      startLearning: "Mulai Belajar",

      howTitle: "Cara Kerjanya",
      howDesc: "Jalur terstruktur untuk menjadi pemikir yang lebih jernih.",

      step1Title: "1. Pelajari Konsep",
      step1Desc: "Pahami teori dengan penjelasan praktis.",
      step2Title: "2. Analisis Kasus Nyata",
      step2Desc: "Terapkan logika pada skenario dunia nyata.",
      step3Title: "3. Uji Pemikiran Anda",
      step3Desc: "Ikuti kuis dan tantang kemampuan bernalar Anda.",

      lfTitle: "Kesalahan Logika",
      lfDesc: "Pelajari cara mengenali kesalahan logika dan lindungi diri dari manipulasi.",
      lfIntroTitle: "Apa Itu Kesalahan Logika?",
      lfIntroDesc: "Kesalahan logika adalah kesalahan dalam penalaran yang melemahkan argumen. Terlihat meyakinkan, tetapi tidak memiliki dasar logika yang kuat.",

      lf1: "Menyerang orangnya, bukan argumennya.",
      lf2: "Memelintir argumen agar lebih mudah diserang.",
      lf3: "Menyajikan hanya dua pilihan padahal ada lebih banyak opsi.",
      lf4: "Mengasumsikan satu langkah kecil akan berujung pada konsekuensi ekstrem.",
      lf5: "Menganggap sesuatu benar hanya karena otoritas mengatakannya.",
      lf6: "Menganggap sesuatu benar karena banyak orang mempercayainya.",

      lfTitle1: "Serangan Personal",
      lfTitle2: "Argumen Orang-orangan",
      lfTitle3: "Dilema Palsu",
      lfTitle4: "Lereng Licin",
      lfTitle5: "Banding pada Otoritas",
      lfTitle6: "Ikut-ikutan",

      prevLabel: "← Sebelumnya",
      prevIntro: "Pengantar",
      nextLabel: "Berikutnya →",
      nextBias: "Bias Kognitif",

      cbHeroTitle: "Kecenderungan Kognitif",
      cbHeroDesc: "Otak Anda kuat, tetapi tidak netral. Kecenderungan kognitif adalah jalan pintas mental yang dapat mendistorsi penilaian.",

      cb1Title: "Kecenderungan untuk Mengonfirmasi",
      cb1Desc: "Mengutamakan informasi yang mendukung keyakinan yang sudah ada.",

      cb2Title: "Kebiasaan Mengaitkan",
      cb2Desc: "Terlalu bergantung pada informasi pertama yang diterima.",

      cb3Title: "Heuristik Ketersediaan",
      cb3Desc: "Menilai kemungkinan berdasarkan seberapa mudah contoh muncul dalam pikiran.",

      cb4Title: "Kebiasaan Berlebihan dalam Kepercayaan Diri",
      cb4Desc: "Melebih-lebihkan pengetahuan atau kemampuan diri.",

      cb5Title: "Efek Halo",
      cb5Desc: "Membiarkan satu sifat positif memengaruhi persepsi secara keseluruhan.",

      cb6Title: "Efek Ikut-ikutan",
      cb6Desc: "Mempercayai sesuatu karena banyak orang lain mempercayainya.",

      prevLabel: "← Sebelumnya",
      nextLabel: "Selanjutnya →",
      prevFallacies: "Sesat Pikir",
      nextMedia: "Literasi Media",

      mlHeroTitle: "Literasi Media",
      mlHeroDesc: "Di dunia yang dipenuhi informasi, kejernihan adalah kekuatan. Pelajari cara mengevaluasi sumber, mendeteksi manipulasi, dan berpikir mandiri.",

      ml1Title: "Evaluasi Sumber",
      ml1Desc: "Periksa kredibilitas, otoritas, dan bukti di balik informasi.",

      ml2Title: "Mendeteksi Misinformasi",
      ml2Desc: "Kenali klaim palsu, berita bohong, dan manipulasi emosional.",

      ml3Title: "Kecenderungan Judul",
      ml3Desc: "Pahami bagaimana pemilihan kata memengaruhi persepsi sebelum fakta dibaca.",

      ml4Title: "Kesadaran Algoritma",
      ml4Desc: "Pahami bagaimana platform sosial menyaring informasi yang Anda lihat.",

      ml5Title: "Fakta vs Opini",
      ml5Desc: "Pisahkan data objektif dari interpretasi subjektif.",

      ml6Title: "Konteks Itu Penting",
      ml6Desc: "Informasi tanpa konteks dapat menyesatkan dan mendistorsi realitas.",

      prevBias: "Bias Kognitif",
      courseComplete: "Materi Selesai",

      quizQuestionLabel: "Pertanyaan",
      quizLoading: "Memuat pertanyaan...",
      quizNext: "Selanjutnya",

      aboutHeroTitle: "Membangun Pikiran Jernih di Dunia yang Bising",
      aboutHeroDesc: "MindForge adalah platform pembelajaran modern yang dirancang untuk membantu individu berpikir kritis, menantang asumsi, dan menavigasi informasi dengan percaya diri.",

      aboutMissionTitle: "Misi Kami",
      aboutMissionDesc: "Memberdayakan orang dengan kerangka berpikir terstruktur untuk meningkatkan kualitas pengambilan keputusan sehari-hari.",

      aboutWhyTitle: "Mengapa Ini Penting",
      aboutWhyDesc: "Di era algoritma, misinformasi, dan kelebihan informasi, kejernihan menjadi keunggulan kompetitif.",

      aboutApproachTitle: "Pendekatan Kami",
      aboutApproachDesc: "Kami menggabungkan logika, psikologi, dan literasi media menjadi modul sederhana dan praktis untuk penggunaan nyata.",

      aboutCoreTitle: "Prinsip Utama",

      value1: "Kejernihan Mengalahkan Kebisingan",
      value2: "Logika Mengalahkan Emosi",
      value3: "Bukti Mengalahkan Opini",
      value4: "Refleksi Mengalahkan Reaksi",

      aboutCtaTitle: "Siap Berpikir Berbeda?",
      aboutCtaBtn: "Mulai Belajar",

      resourcesHeroTitle: "Sumber Terpilih untuk Pemikir Mandiri",
      resourcesHeroDesc: "Perluas wawasan Anda dengan materi pilihan yang dirancang untuk memperkuat kemampuan analitis dan berpikir kritis.",

      resourcesReadingTitle: "📚 Bacaan Rekomendasi",
      resourcesFrameworkTitle: "🧠 Riset & Kerangka Berpikir",
      resourcesToolsTitle: "🛠 Alat Praktis",

      book1: "Thinking, Fast and Slow — Daniel Kahneman",
      book2: "The Demon-Haunted World — Carl Sagan",
      book3: "Factfulness — Hans Rosling",

      framework1: "Taksonomi Bloom",
      framework2: "Peta Bias Kognitif",
      framework3: "Tes CRAAP (Evaluasi Sumber)",

      tool1: "Checklist pemeriksa fakta",
      tool2: "Template struktur argumen",
      tool3: "Lembar evaluasi diri bias",

      contactHeroTitle: "Mari Bangun Pemikiran yang Lebih Jernih Bersama",
      contactHeroDesc: "Baik Anda pendidik, pelajar, maupun organisasi, kami terbuka untuk kolaborasi dan masukan.",

      contactGetTitle: "Hubungi Kami",
      contactGetDesc: "MindForge dirancang untuk memberdayakan cara berpikir yang lebih baik. Jika Anda memiliki ide, masukan, atau ingin bekerja sama, kami siap mendengar.",
      contactLocation: "Lokasi: Platform Digital",

      contactName: "Nama Anda",
      contactEmail: "Email Anda",
      contactMessage: "Pesan Anda",
      contactBtn: "Kirim Pesan",

    }
  };

  function applyLanguage(lang) {

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang] && translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (translations[lang] && translations[lang][key]) {
        el.placeholder = translations[lang][key];
      }
    });

    if (toggleBtn) {
      toggleBtn.textContent = lang === "en" ? "ID" : "EN";
    }
  }

  // INIT
  applyLanguage(currentLang);

  // TOGGLE
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      currentLang = currentLang === "en" ? "id" : "en";
      localStorage.setItem("lang", currentLang);
      applyLanguage(currentLang);
    });
  }

});

document.addEventListener("DOMContentLoaded", function () {

  const newsletterForm = document.getElementById("newsletterForm");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const lang = localStorage.getItem("lang") || "en";

      const message = lang === "en"
        ? "You're subscribed successfully!"
        : "Berhasil berlangganan!";

      showToast(message);
      newsletterForm.reset();
    });
  }

  const contactForm = document.querySelector(".contact-form form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const lang = localStorage.getItem("lang") || "en";

      const message = lang === "en"
        ? "Message sent successfully!"
        : "Pesan berhasil dikirim!";

      showToast(message);
      contactForm.reset();
    });
  }

});

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) {
    console.log("Toast element not found");
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

document.addEventListener("DOMContentLoaded", function () {

  const scrollBtn = document.getElementById("scrollTopBtn");

  if (!scrollBtn) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      scrollBtn.classList.add("show");
    } else {
      scrollBtn.classList.remove("show");
    }
  });

  scrollBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

});

document.addEventListener("DOMContentLoaded", function () {

  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (!hamburger || !navMenu) return;

  hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

});