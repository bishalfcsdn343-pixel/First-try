const words = [
  { bn: "পানি", en: "water", phonetic: "/ˈwɔː.tər/", category: "Nature", exampleBn: "আমি পানি পান করি।", exampleEn: "I drink water." },
  { bn: "বই", en: "book", phonetic: "/bʊk/", category: "Education", exampleBn: "সে একটি বই পড়ছে।", exampleEn: "She is reading a book." },
  { bn: "গাছ", en: "tree", phonetic: "/triː/", category: "Nature", exampleBn: "বাগানে একটি বড় গাছ আছে।", exampleEn: "There is a big tree in the garden." },
  { bn: "বন্ধু", en: "friend", phonetic: "/frend/", category: "People", exampleBn: "রাহুল আমার বন্ধু।", exampleEn: "Rahim is my friend." },
  { bn: "সুন্দর", en: "beautiful", phonetic: "/ˈbjuː.tɪ.fəl/", category: "Adjectives", exampleBn: "এই ফুলটি সুন্দর।", exampleEn: "This flower is beautiful." },
  { bn: "সুখ", en: "happiness", phonetic: "/ˈhæp.i.nəs/", category: "Emotions", exampleBn: "তার মুখে সুখের হাসি।", exampleEn: "There is happiness on his face." },
  { bn: "পৃথিবী", en: "earth", phonetic: "/ɜːθ/", category: "Nature", exampleBn: "পৃথিবী সূর্যের চারদিকে ঘোরে।", exampleEn: "The Earth moves around the sun." },
  { bn: "বিদ্যালয়", en: "school", phonetic: "/skuːl/", category: "Education", exampleBn: "আমি প্রতিদিন বিদ্যালয়ে যাই।", exampleEn: "I go to school every day." },
  { bn: "ভালোবাসা", en: "love", phonetic: "/lʌv/", category: "Emotions", exampleBn: "ভালোবাসা জীবন সুন্দর করে।", exampleEn: "Love makes life beautiful." },
  { bn: "খাওয়া", en: "to eat", phonetic: "/tuː iːt/", category: "Actions", exampleBn: "আমরা দুপুরে ভাত খাই।", exampleEn: "We eat rice at noon." },
  { bn: "চলুন", en: "let us go", phonetic: "/lɛt əz ɡoʊ/", category: "Actions", exampleBn: "চলুন বাগানে যাই।", exampleEn: "Let us go to the garden." },
  { bn: "মা", en: "mother", phonetic: "/ˈmʌð.ər/", category: "People", exampleBn: "মা আমার জন্য রান্না করেন।", exampleEn: "My mother cooks for me." },
  { bn: "বাবা", en: "father", phonetic: "/ˈfɑː.ðər/", category: "People", exampleBn: "বাবা অফিসে যান।", exampleEn: "Father goes to the office." },
  { bn: "রোদ", en: "sunlight", phonetic: "/ˈsʌn.laɪt/", category: "Nature", exampleBn: "ঘরে উষ্ণ রোদ ঢুকছে।", exampleEn: "Warm sunlight enters the room." },
  { bn: "আকাশ", en: "sky", phonetic: "/skaɪ/", category: "Nature", exampleBn: "আকাশে অনেক মেঘ আছে।", exampleEn: "There are many clouds in the sky." },
  { bn: "বুদ্ধিমান", en: "intelligent", phonetic: "/ɪnˈtel.ɪ.dʒənt/", category: "Adjectives", exampleBn: "তনিম একটি বুদ্ধিমান ছেলে।", exampleEn: "Tanim is an intelligent boy." },
  { bn: "কণা", en: "particle", phonetic: "/ˈpɑː.tɪ.kəl/", category: "Science", exampleBn: "বাইরে ধুলোর কণা দেখা যায়।", exampleEn: "Dust particles are visible outside." },
  { bn: "শিখন", en: "learning", phonetic: "/ˈlɜː.nɪŋ/", category: "Education", exampleBn: "শিখন একটি আজীবন প্রক্রিয়া।", exampleEn: "Learning is a lifelong process." },
  { bn: "চাঁদ", en: "moon", phonetic: "/muːn/", category: "Nature", exampleBn: "চাঁদ রাতের আকাশে জ্বলে।", exampleEn: "The moon shines in the night sky." },
  { bn: "দুঃখ", en: "sadness", phonetic: "/ˈsæd.nəs/", category: "Emotions", exampleBn: "তার চোখে দুঃখ দেখা যায়।", exampleEn: "Sadness is visible in her eyes." },
  { bn: "ঘুম", en: "sleep", phonetic: "/sliːp/", category: "Actions", exampleBn: "শিশুটি গভীর ঘুমে আছে।", exampleEn: "The child is in a deep sleep." },
  { bn: "পাহাড়", en: "mountain", phonetic: "/ˈmaʊn.tən/", category: "Nature", exampleBn: "দূরে একটি উঁচু পাহাড় আছে।", exampleEn: "There is a tall mountain in the distance." },
  { bn: "বিজ্ঞান", en: "science", phonetic: "/ˈsaɪ.əns/", category: "Science", exampleBn: "বিজ্ঞান আমাদের বিশ্ব বুঝতে সাহায্য করে।", exampleEn: "Science helps us understand the world." },
  { bn: "খেলা", en: "game", phonetic: "/ɡeɪm/", category: "Actions", exampleBn: "বাচ্চারা মাঠে খেলা করছে।", exampleEn: "The children are playing in the field." }
];
words.push(...window.additionalWords);

const categories = [
  { name: "All words", icon: "◎", filter: "All" },
  { name: "Nature", icon: "♧", filter: "Nature" },
  { name: "People", icon: "♙", filter: "People" },
  { name: "Education", icon: "▤", filter: "Education" },
  { name: "Emotions", icon: "♡", filter: "Emotions" },
  { name: "Vocabulary", icon: "Aa", filter: "Vocabulary" },
  { name: "Everyday", icon: "⌂", filter: "Actions" }
];

const categoryList = document.querySelector("#categoryList");
const wordGrid = document.querySelector("#wordGrid");
const searchInput = document.querySelector("#searchInput");
const resultCount = document.querySelector("#resultCount");
const resultsTitle = document.querySelector("#resultsTitle");
const resultsEyebrow = document.querySelector("#resultsEyebrow");
const emptyState = document.querySelector("#emptyState");
let activeCategory = "All";

function renderCategories() {
  categoryList.innerHTML = categories.map((category, index) => `
    <button class="category-card ${index === 0 ? "active" : ""}" type="button" data-category="${category.filter}">
      <span class="category-icon" aria-hidden="true">${category.icon}</span>
      <strong>${category.name}</strong>
      <small>${category.filter === "All" ? `${words.length} words` : `${words.filter(word => word.category === category.filter).length} words`}</small>
    </button>
  `).join("");
}

function renderWords(items) {
  wordGrid.hidden = items.length === 0;
  emptyState.hidden = items.length !== 0;
  resultCount.textContent = `${items.length} ${items.length === 1 ? "word" : "words"}`;
  wordGrid.innerHTML = items.map(word => `
    <article class="word-card">
      <div class="word-top">
        <h3 class="bengali">${word.bn}</h3>
        <button class="sound-btn" type="button" data-word="${word.en}" aria-label="Listen to ${word.en}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Zm12.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12Zm-2.5-8.9v2.06a7 7 0 0 1 0 13.68v2.06a9 9 0 0 0 0-17.8Z"/></svg>
        </button>
      </div>
      <p class="english">${word.en}</p>
      ${word.phonetic ? `<span class="phonetic">${word.phonetic}</span>` : ""}
      ${word.exampleBn && word.exampleEn
        ? `<p class="example"><strong>${word.exampleBn}</strong><br>${word.exampleEn}</p>`
        : `<p class="example">Meaning may change depending on context.</p>`}
      <span class="word-category">${word.category}</span>
    </article>
  `).join("");
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  let items = words;
  if (activeCategory !== "All") {
    items = items.filter(word => word.category === activeCategory);
  }
  if (query) {
    items = items.filter(word =>
      word.bn.includes(query) ||
      word.en.toLowerCase().includes(query) ||
      word.category.toLowerCase().includes(query)
    );
  }
  resultsEyebrow.textContent = query ? "Search results" : activeCategory === "All" ? "Featured words" : "Category";
  resultsTitle.textContent = query ? `“${searchInput.value.trim()}”` : activeCategory === "All" ? "Start learning" : activeCategory;
  renderWords(items);
}

function speakWord(word) {
  if (!("speechSynthesis" in window)) {
    showToast("Pronunciation is not supported by this browser.");
    return;
  }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  speechSynthesis.speak(utterance);
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

renderCategories();
renderWords(words.slice(0, 9));
resultCount.textContent = "9 featured words";

document.querySelector("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  activeCategory = "All";
  document.querySelectorAll(".category-card").forEach(card => card.classList.remove("active"));
  document.querySelector(".category-card").classList.add("active");
  applyFilters();
  document.querySelector("#learn").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll(".quick-searches button").forEach(button => {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.search;
    document.querySelector("#searchForm").requestSubmit();
  });
});

categoryList.addEventListener("click", event => {
  const card = event.target.closest(".category-card");
  if (!card) return;
  searchInput.value = "";
  activeCategory = card.dataset.category;
  document.querySelectorAll(".category-card").forEach(item => item.classList.toggle("active", item === card));
  applyFilters();
  document.querySelector("#learn").scrollIntoView({ behavior: "smooth", block: "start" });
});

wordGrid.addEventListener("click", event => {
  const button = event.target.closest(".sound-btn");
  if (button) speakWord(button.dataset.word);
});

document.querySelector("#clearSearch").addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "All";
  document.querySelectorAll(".category-card").forEach((card, index) => card.classList.toggle("active", index === 0));
  applyFilters();
  searchInput.focus();
});

document.querySelector("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  document.querySelector("#themeToggle span").textContent = dark ? "☀" : "☾";
  localStorage.setItem("shobdo-theme", dark ? "dark" : "light");
});

if (localStorage.getItem("shobdo-theme") === "dark") {
  document.body.classList.add("dark");
  document.querySelector("#themeToggle span").textContent = "☀";
}

document.querySelector("#prevCategory").addEventListener("click", () => {
  categoryList.scrollBy({ left: -220, behavior: "smooth" });
});
document.querySelector("#nextCategory").addEventListener("click", () => {
  categoryList.scrollBy({ left: 220, behavior: "smooth" });
});
