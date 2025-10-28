const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const resultsDiv = document.getElementById("results");

function generateLLMDescription(title, author) {
  const keywords = title.toLowerCase();
  if (keywords.includes("harry") || keywords.includes("wizard"))
    return "A magical adventure full of courage, friendship, and discovery.";
  if (keywords.includes("love") || keywords.includes("heart"))
    return "A heartwarming tale exploring love, emotions, and relationships.";
  if (keywords.includes("war") || keywords.includes("battle"))
    return "An intense story of conflict, bravery, and survival.";
  if (keywords.includes("future") || keywords.includes("robot"))
    return "A thought-provoking glimpse into technology and the future of humanity.";
  return `An engaging read by ${author || "an unknown author"}, offering unique insights and storytelling.`;
}

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (!query) {
    alert("Please enter a book title!");
    return;
  }

  resultsDiv.innerHTML = "<p>Loading books...</p>";

  fetch(`https://openlibrary.org/search.json?title=${query}`)
    .then(res => res.json())
    .then(data => {
      if (!data.docs.length) {
        resultsDiv.innerHTML = "<p>No books found for this title.</p>";
        return;
      }

      resultsDiv.innerHTML = data.docs.slice(0, 10).map(book => {
        const cover = book.cover_i
          ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
          : "https://via.placeholder.com/200x250?text=No+Cover";

        const author = book.author_name ? book.author_name[0] : "Unknown";
        const llmText = generateLLMDescription(book.title, author);

        return `
          <div class="card">
            <img src="${cover}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p><strong>Author:</strong> ${author}</p>
            <p><strong>Year:</strong> ${book.first_publish_year || "N/A"}</p>
            <p class="ai-desc"><em>${llmText}</em></p>
          </div>
        `;
      }).join("");
    })
    .catch(err => {
      resultsDiv.innerHTML = `<p>Error fetching books: ${err.message}</p>`;
    });
});
