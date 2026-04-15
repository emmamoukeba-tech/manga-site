const container = document.getElementById("favorisList");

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

let favoris = JSON.parse(localStorage.getItem("favoris")) || [];

function displayFavoris() {
    container.innerHTML = "";

    const favorisAnimes = animes.filter(anime =>
        favoris.includes(anime.title)
    );

    if (favorisAnimes.length === 0) {
        container.innerHTML = "<p>Aucun favori 😢</p>";
        return;
    }

    favorisAnimes.forEach(anime => {
        container.innerHTML += `
            <div class="card">
                <img src="${anime.image}">
                <h3>${anime.title}</h3>
                <p>${anime.genre}</p>
            </div>
        `;
    });
}

displayFavoris();