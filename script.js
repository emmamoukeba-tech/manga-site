const animes = [
    {
        title: "Attack on Titan",
        genre: "Action",
        image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg"
    },
    {
        title: "Demon Slayer",
        genre: "Action",
        image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg"
    },
    {
        title: "Jujutsu Kaisen",
        genre: "Action",
        image: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg"
    },
    {
        title: "Tokyo Ghoul",
        genre: "Seinen",
        image: "https://cdn.myanimelist.net/images/anime/5/64449.jpg"
    },
    {
        title: "Fruits Basket",
        genre: "Romance",
        image: "https://cdn.myanimelist.net/images/anime/1440/100816.jpg"
    },
    {
        title: "Your Name",
        genre: "Romance",
        image: "https://cdn.myanimelist.net/images/anime/5/87048.jpg"
    }
];

const container = document.getElementById("animeList");
const search = document.getElementById("search");

let favoris = JSON.parse(localStorage.getItem("favoris")) || [];

function toggleFavori(title) {
    if (favoris.includes(title)) {
        favoris = favoris.filter(fav => fav !== title);
    } else {
        favoris.push(title);
    }

    localStorage.setItem("favoris", JSON.stringify(favoris));
    displayAnimes(animes);
}

function displayAnimes(list) {
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>Aucun résultat 😢</p>";
        return;
    }

    list.forEach(anime => {
        const isFav = favoris.includes(anime.title);

         container.innerHTML += `
    <div class="card" onclick="goToDetail('${anime.title}')">
        <img src="${anime.image}">
        <h3>${anime.title}</h3>
        <p>${anime.genre}</p>
        <button onclick="event.stopPropagation(); toggleFavori('${anime.title}')"
        class="${isFav ? 'active' : ''}">
            ${isFav ? '❤️ Favori' : '🤍 Ajouter'}
        </button>
    </div>          
        `;
    });
}
function goToDetail(title) {
    window.location.href = "detail.html?title=" + title;
}
search.addEventListener("input", () => {
    const value = search.value.toLowerCase();

    const filtered = animes.filter(anime =>
        anime.title.toLowerCase().includes(value) ||
        anime.genre.toLowerCase().includes(value)
    );

    displayAnimes(filtered);
});

displayAnimes(animes);