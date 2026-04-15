const animes = [
    {
        title: "Attack on Titan",
        genre: "Action",
        description: "Des humains combattent des titans géants.",
        image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg"
    },
    {
        title: "Demon Slayer",
        genre: "Action",
        description: "Un garçon combat les démons pour sauver sa sœur.",
        image: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg"
    }
];

const params = new URLSearchParams(window.location.search);
const title = params.get("title");

const anime = animes.find(a => a.title === title);

const detail = document.getElementById("detail");

if (anime) {
    detail.innerHTML = `
        <h1>${anime.title}</h1>
        <img src="${anime.image}" width="300">
        <p>${anime.genre}</p>
        <p>${anime.description}</p>
    `;
}