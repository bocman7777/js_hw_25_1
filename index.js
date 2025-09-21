const emojis = ["😀", "😂", "😍", "😎", "🤔"];
const storageKey = "emojiVotes";

let votes = JSON.parse(localStorage.getItem(storageKey)) || {};

emojis.forEach(e => {
    if (!(e in votes)) votes[e] = 0;
});

const container = document.getElementById("emojiList");

function renderEmojis() {
    container.innerHTML = "";
    emojis.forEach(e => {
        const div = document.createElement("div");
        div.className = "emoji";
        div.innerHTML = `
      <span>${e}</span>
      <span class="count">${votes[e]}</span>
    `;
        div.addEventListener("click", () => {
            votes[e]++;
            localStorage.setItem(storageKey, JSON.stringify(votes));
            renderEmojis();
        });
        container.appendChild(div);
    });
}

renderEmojis();

document.getElementById("showResults").addEventListener("click", () => {
    const maxVotes = Math.max(...Object.values(votes));
    if (maxVotes === 0) {
        document.getElementById("result").innerText = "Ще ніхто не голосував!";
        return;
    }
    const winners = Object.entries(votes)
        .filter(([emoji, count]) => count === maxVotes)
        .map(([emoji]) => emoji);
    document.getElementById("result").innerText = "Переможець: " + winners.join(" ");
});

document.getElementById("clearResults").addEventListener("click", () => {
    votes = {};
    emojis.forEach(e => votes[e] = 0);
    localStorage.removeItem(storageKey);
    renderEmojis();
    document.getElementById("result").innerText = "";
});
