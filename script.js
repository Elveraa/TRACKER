// TRACKER TRACKS DATABASE


const mdaAlbums = [
    {
        year: 2019,
        cover: "images/discografia/mda/mda-2019.jpg",
        link: "https://open.spotify.com/album/43HfKauuzgekoXYS3uYfFp",
        songs: [
            "Medicine",
            "Forever 24 H",
            "Negra Lana",
            "Water",
            "Scalextric",
            "Abierto Hasta el Amanecer",
            "Novela Medieval",
            "Amityville",
            "Final Fantasy Gore",
            "Hood Mood",
            "Efecto Dominó",
            "Fell in Luv in Strip Club",
            "Astaroth"
        ]
    },
    {
        year: 2020,
        cover: "images/discografia/mda/mda-2020.jpg",
        link: "https://open.spotify.com/album/1p9iuEcOShanyKXL3mUBjb",
        songs: [
            "MOZART",
            "Coketa",
            "Nokia 3310",
            "Super Stacy Malibú",
            "Bwin / Jet Lag"
        ]
    },
     {
        year: 2021,
        cover: "images/discografia/mda/mda-2021.jpg",
        link: "https://open.spotify.com/album/4luzAzPHeDTx8bElxQ4zYY",
        songs: [
            "heªvy metª",
            "Noriª Anímicª",
            "Llegªré Ayer",
            "We ªre the Universe",
            "K4M1K4ZE + betrªyªl",
            "me evªde",
            "Kate Mossh pit",
            "NEVER EVER DiE",
            "Club Bªbylon (Miªmi) (feat. Kid Bali)",
            "Romªnce Mªsocª",
            "megªconstelªciones",
            "20S 20K0S AÑ0S 20",
            "destino oculto",
            "ubi vibes",
            "esmerªldª",
            "Cªr2go",
            "bªcteriªs",
            "RAW",
            "frisbee bitch",
            "viªjerª de erªsmus",
            "0.o + el grªn Gªtsby",
            "dirty Diªnª",
            "glªciªr",
            "unfoolish2k21"
        ]
    },
    {
        year: 2022,
        cover: "images/discografia/mda/mda-2022.jpg",
        link: "https://open.spotify.com/album/2L5ojEWG3NUH9pxTRhWFEn",
        songs: [
            "CEO",
            "Sauron",
            "Avatar",
            "Cruce de Caminos",
            "La Vida Sigue",
            "Reset",
            "Sigilo",
            "Hilo de Baba",
            "Molly World",
            "Armani y Bvlgari",
            "Cartoon Luv",
            "Acupuntura (Og Version)",
            "Jacuzzi",
            "Mi isla",
            "Coleta",
            "Romance Medieval",
            "Efecto Mariposa",
            "Control Remoto",
            "Hockeystick",
            "iPHONE 13",
            "Coketa pt. 2",
            "Negra Lana 2"
        ]
    },
    {
        year: 2023,
        cover: "images/discografia/mda/mda-2023.jpg",
        link: "https://open.spotify.com/album/5uFeZD2kxLEknswgQmvOcF",
        songs: [
            "Jeff Hªrdy",
            "Boo Boo",
            "Kozªrt",
            "4tro",
            "Romªnce d2 Leo's",
            "Gulª Extrªterrestre",
            "detOx",
            "FiNissiMo",
            "Noriª Anímicª ii",
            "Mulª Rouge",
            "Corner Plªns",
            "Issues Slayer",
            "Lª Nªve",
            "oY3//Amityville ii",
            "Lisª & Nelson",
            "Muª",
            "Vibe",
            "Ahorª que????",
            "No ªutotune freestyle ii: no ªdlibs",
            "S€X¥ b4 MON€¥",
            "Serª peor",
            "nª nª x2"
        ]
    },
        {
        year: 2024,
        cover: "images/discografia/mda/mda-2024.jpg",
        link: "https://open.spotify.com/album/52sXPLbPzr7AMm092zZXzn",
        songs: [
            "Partimos",
            "me agobye",
            "Wonderland Eurasia",
            "JFK",
            "Fresh Frozen",
            "Lágrimas Negras",
            "rMb",
            "Moschino & Marni",
            "LaEsenciaEmocional",
            "Gracias (Tengo To)"
        ]
    },
    {
        year: 2025,
        cover: "images/discografia/mda/mda-2025.jpg",
        link: "https://open.spotify.com/album/2T9nCMTks8VjSXJRTmw142",
        songs: [
            "El club de los 27",
            "Me prefieres a mi",
            "Con la pinga por fuera",
            "TU TAN… YO TAN…",
            "Destino Final?",
            "Parthenope",
            "Siesta en el /\\/\\/urakami",
            "imlovin'it",
            "Día Verde",
            "SEXORCISMO",
            "sin GPS",
            "Back 2 Back\\/\\/oods",
            "Jessica Alba",
            "pesadilla antes de una vida",
            "Pelle Pelle",
            "Cheater",
            "Sexo Slasher",
            "Timothée Chalamet",
            "Priscila (el jerk del Titanic)",
            "Jollibee",
            "Remi Gaillard",
            "2pa2",
            "/\\/\\/OTOCROSS",
            "LAZY BOY",
            "Cuero Adicto",
            "Sentirme Como Antes",
            "QUE /\\/\\/AL"
        ]
    },
    {
        year: 2026,
        cover: "images/discografia/mda/mda-2026.jpg",
        link: "https://open.spotify.com/album/2yKzBxdZG8jv0amIVtCtBP",
        songs: [
            "MÚSICA TE AMO",
            "BONITA & SOFISTICADA",
            "QUIÉN ES QUIÉN?",
            "NERVIOSA",
            "EL REFRÁN",
            "HECHIZO",
            "GASLiGHTiNG",
            "TU GIGOLOVE",
            "YO + NADIE",
            "BAILANDO BOY",
            "AMIGOS",
            "PASOS PROHIBIDOS",
            "LLAMADA PERDIDA"
        ]
    }
];

const trackerTracks = mdaAlbums.flatMap(album =>
    album.songs.map(title => ({
        title,
        artist: "MDA",
        cover: album.cover,
        date: String(album.year),
        platform: "Spotify",
        link: album.link
    }))
);


function renderTracks() {
    const tracksGrid = document.getElementById("tracksGrid");

    if (!tracksGrid) return;

    if (trackerTracks.length === 0) {
        tracksGrid.innerHTML = `
            <p class="tracks-empty">PRÓXIMAMENTE.</p>
        `;
        return;
    }

    tracksGrid.innerHTML = trackerTracks.map(track => `
        <article class="track-card">
            <img src="${track.cover}" alt="${track.title}">
            <div class="track-card-info">
                <h3>${track.title}</h3>
                <p>${track.artist}</p>
                <span>${track.date}</span>
                <a href="${track.link}" target="_blank" rel="noopener noreferrer">
                    ESCUCHAR ↗
                </a>
            </div>
        </article>
    `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
    // TRACKER DATABASE SEARCH

    const databaseInput = document.getElementById("artistDatabaseSearch");
    const databaseResults = document.getElementById("artistDatabaseResults");

    const databaseArtists = [
    {
        name: "MDA",
        description: "EL MEJOR DIRECTO DE LA ESCENA",
        key: "mda",
        image: "images/mda.jpeg",
        monthlyListeners: null
    },
    {
        name: "METRIKA",
        description: "IMPULSIVA Y MEDITERRÁNEA",
        key: "metrika",
        image: "images/metrika.jpeg",
        monthlyListeners: null
    },
    {
        name: "LORNA",
        description: "LA REINA DEL PUNTO",
        key: "lorna",
        image: "images/lorna.jpg",
        monthlyListeners: null
    },
    {
        name: "XAVIBO",
        description: "UNA FORMA DIFERENTE DE SENTIR",
        key: "xavibo",
        image: "images/xavibo.jpg",
        monthlyListeners: "421,5 mil"
    }
];

    if (databaseInput && databaseResults) {

        databaseInput.addEventListener("input", () => {

            const term = databaseInput.value.trim().toLowerCase();

            databaseResults.innerHTML = "";

            if (!term) return;

            const matches = databaseArtists.filter(artist =>
                artist.name.toLowerCase().includes(term)
            );

            if (matches.length === 0) {
                databaseResults.textContent = "NO SE HAN ENCONTRADO ARTISTAS.";
                return;
            }

            matches.forEach(artist => {

                const result = document.createElement("div");
                result.classList.add("database-artist-result");

                result.innerHTML = `
    <img src="${artist.image}" alt="${artist.name}">
    <div class="database-artist-info">
        <h3>${artist.name}</h3>
        <p>${artist.description}</p>
        <span>OYENTES MENSUALES: ${artist.monthlyListeners ?? "PENDIENTE"}</span>
        <br>
        <span>VER PERFIL →</span>
    </div>
`;

                result.addEventListener("click", () => {
                    openArtist(artist.key);
                });

                databaseResults.appendChild(result);

            });

        });

    }
    const searchInput = document.getElementById("searchInput");
    const searchResults = document.getElementById("searchResults");

    if (!searchInput || !searchResults) return;

    const categories = {
        charts: "CHARTS",
        underground: "UNDERGROUND",
        artistas: "ARTISTAS",
        tracks: "TRACKS",
        news: "NEWS",
        concerts: "LIVE",
        inicio: "INICIO"
    };

    searchInput.addEventListener("input", () => {

    const searchTerm = searchInput.value.trim().toLowerCase();

    searchResults.innerHTML = "";

    if (!searchTerm) {
        searchResults.classList.remove("active");
        return;
    }

    const foundResults = new Set();

    // BUSCAR EN LA WEB
    const elements = document.querySelectorAll(
    "main section h2, main section h3, main section h4, main section p"
);

    elements.forEach((element) => {

        const text = element.innerText.trim();
        if (text.includes("EL MEJOR DIRECTO DE LA ESCENA")) return;
        const section = element.closest("section");
        const artistCard = element.closest(".artist-info")?.closest(".artist-card");

        if (!section || foundResults.size >= 6) return;

        if (
    text.toLowerCase().includes(searchTerm) &&
    !text.toLowerCase().includes("el mejor directo de la escena") &&
    !foundResults.has(text.toLowerCase())
) {

            foundResults.add(text.toLowerCase());

            const result = document.createElement("div");
            result.classList.add("search-result-item");

            const category = document.createElement("span");
            category.classList.add("search-result-category");
            category.textContent = categories[section.id] || "TRACKER";

            const title = document.createElement("span");
            title.textContent = text;

            result.appendChild(category);
            result.appendChild(title);

    result.addEventListener("click", () => {

    if (artistCard) {
        const artistName = element.textContent.trim().toLowerCase();
        openArtist(artistName);
    } else {
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    searchResults.classList.remove("active");
    searchInput.value = "";

});

            searchResults.appendChild(result);
        }
    });

    // BUSCAR CANCIONES EN LA BASE DE DATOS
    trackerTracks.forEach((track) => {

        if (foundResults.size >= 6) return;

        const matches =
            track.title.toLowerCase().includes(searchTerm) ||
            track.artist.toLowerCase().includes(searchTerm);

        const key = `track-${track.title}-${track.artist}`;

        if (matches && !foundResults.has(key)) {

            foundResults.add(key);

            const result = document.createElement("div");
            result.classList.add("search-result-item");

            const category = document.createElement("span");
            category.classList.add("search-result-category");
            category.textContent = `CANCIÓN · ${track.artist}`;

            const title = document.createElement("span");
            title.textContent = track.title;

            result.appendChild(category);
            result.appendChild(title);

            result.addEventListener("click", () => {
                window.open(track.link, "_blank", "noopener,noreferrer");

                searchResults.classList.remove("active");
                searchInput.value = "";
            });

            searchResults.appendChild(result);
        }
    });
    // AQUÍ PEGAS TODO EL CÓDIGO NUEVO
    // BUSCAR ARTISTAS EN LA BASE DE DATOS
    databaseArtists.forEach((artist) => {

        if (foundResults.size >= 6) return;

        if (artist.name.toLowerCase().includes(searchTerm)) {

            const key = `artist-${artist.key}`;

            if (foundResults.has(key)) return;

            foundResults.add(key);

            const result = document.createElement("div");
            result.classList.add("search-result-item");

            const category = document.createElement("span");
            category.classList.add("search-result-category");
            category.textContent = "ARTISTA";

            const title = document.createElement("span");
            title.textContent = artist.name;

            result.appendChild(category);
            result.appendChild(title);

            result.addEventListener("click", () => {
                openArtist(artist.key);
                searchResults.classList.remove("active");
                searchInput.value = "";
            });

            searchResults.appendChild(result);
        }
    });

    if (foundResults.size === 0) {
        searchResults.textContent = "NO SE HAN ENCONTRADO RESULTADOS.";
    }
    if (foundResults.size === 0) {
        searchResults.textContent = "NO SE HAN ENCONTRADO RESULTADOS.";
    }

    searchResults.classList.add("active");

});

document.addEventListener("click", (event) => {

    if (
        !searchInput.contains(event.target) &&
        !searchResults.contains(event.target)
    ) {
        searchResults.classList.remove("active");
    }

});

searchInput.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        searchResults.classList.remove("active");
        searchInput.value = "";
    }

});

});

const artists = {
    mda: {
        name: "MDA",
        description: "EL MEJOR DIRECTO DE LA ESCENA",
        image: "images/mda.jpeg",
       monthlyListeners: "178,8 mil",
biography: `Marcos de Arriba, conocido artísticamente como MDA, nació el 22 de agosto de 1998 en Zaragoza y creció en Ponferrada. es un artista español nacido en Zaragoza y criado en Ponferrada. Desde pequeño mostró una gran pasión por la música, influenciado por su familia y especialmente por su hermano mayor, que le acercó al rap. Comenzó a escribir canciones durante su infancia y a grabar música siendo adolescente.

Su propuesta musical destaca por su libertad creativa y su constante evolución. A lo largo de su trayectoria ha experimentado con sonidos como el trap, el hyperpop, el digicore y la electrónica, construyendo una identidad difícil de encasillar.

Con proyectos como ATEMPORAL, ^^7^, INTELIGENCIA ARTIFICIAL y LATENCIA EMOCIONAL, MDA fue desarrollando un universo artístico propio dentro de la escena underground española.

Sus letras exploran el amor, el desamor, la amistad, el deseo y sus propias experiencias. Su personalidad artística, su particular forma de escribir y su energía sobre el escenario lo han convertido en una de las figuras más reconocibles de la nueva escena urbana española.

MDA no busca quedarse dentro de un género: su música evoluciona con él.`,
topTracks: [],
latestReleases: [
    "MIL DÍAS AMANDO (2026)",
    "/\\/\\OLLY \\/\\/ORLD (2025)"
],discography: [
    {
    year: 2016,
    title: "MDA x Don Gotti",
    type: "DEBUT",
    date: "23 FEBRERO 2016",
    image: "images/discografia/mda/mda-2016.jpg",
    link: "https://www.youtube.com/watch?v=JeIjHE8Gptc"
},
   {
    year: 2017,
    title: "¥AV€¥A📼",
    type: "MEJOR CANCIÓN",
    date: "17 OCTUBRE 2017",
    image: "images/discografia/mda/mda-2017.jpg",
    link: "https://www.youtube.com/watch?v=MI8bLMUFTH4"
},
    {
    year: 2018,
    title: "STORM",
    type: "PRIMERA MIXTAPE",
    date: "6 SEPTIEMBRE 2018",
    image: "images/discografia/mda/mda-2018.jpg",
    link: "https://www.youtube.com/watch?v=u6vdrJjIm0s"
},
{
    year: 2019,
    title: "ATEMPORAL",
    type: "PRIMER ÁLBUM",
    date: "19 JULIO 2019",
    image: "images/discografia/mda/mda-2019.jpg",
    link: "https://open.spotify.com/album/43HfKauuzgekoXYS3uYfFp"
},

{
    year: 2020,
    title: "JET LAG (ATEMPORAL 2)",
    type: "MEJOR EP",
    date: "29 SEPTIEMBRE 2020",
    image: "images/discografia/mda/mda-2020.jpg",
    link: "https://open.spotify.com/album/1p9iuEcOShanyKXL3mUBjb"
},
{
    year: 2021,
    title: "^^7^",
    type: "MEJOR ÁLBUM",
    date: "19 NOVIEMBRE 2021",
    image: "images/discografia/mda/mda-2021.jpg",
    link: "https://open.spotify.com/album/4luzAzPHeDTx8bElxQ4zYY"
},
{
    year: 2022,
    title: "INTELIGENCIA ARTIFICIAL",
    type: "MEJOR ÁLBUM",
    date: "7 JULIO 2022",
    image: "images/discografia/mda/mda-2022.jpg",
    link: "https://open.spotify.com/album/2L5ojEWG3NUH9pxTRhWFEn"
},
{
    year: 2023,
    title: "^^7^ ii",
    type: "LANZAMIENTO DESTACADO",
    date: "1 JUNIO 2023",
    image: "images/discografia/mda/mda-2023.jpg",
    link: "https://open.spotify.com/album/5uFeZD2kxLEknswgQmvOcF"
},
{
    year: 2024,
    title: "LATENCIA EMOCIONAL",
    type: "MEJOR ÁLBUM",
    date: "28 MARZO 2024",
    image: "images/discografia/mda/mda-2024.jpg",
    link: "https://open.spotify.com/album/52sXPLbPzr7AMm092zZXzn"
},
{
    year: 2025,
    title: "/\\/\\OLLY \\/\\/ORLD",
    type: "MEJOR ÁLBUM",
    date: "14 FEBRERO 2025",
    image: "images/discografia/mda/mda-2025.jpg",
    link: "https://open.spotify.com/album/2whRcPzJX4eN0r2tcgPY4e"
},
{
    year: 2026,
    title: "MIL DÍAS AMANDO",
    type: "MEJOR ÁLBUM",
    date: "22 OCTUBRE 2026",
    image: "images/discografia/mda/mda-2026.jpg",
    link: "https://open.spotify.com/album/2yKzBxdZG8jv0amIVtCtBP"
}

]
    },

    metrika: {
        name: "METRIKA",
        description: "IMPULSIVA Y MEDITERRÁNEA",
        image: "images/metrika.jpeg",
        monthlyListeners: "1.276.231",
        biography: "",
        topTracks: [],
        latestReleases: [],listenersHistory: [
    { date: "03 NOV", listeners: 1220918 },
    { date: "04 NOV", listeners: 1228620 },
    { date: "05 NOV", listeners: 1236066 },
    { date: "06 NOV", listeners: 1242837 },
    { date: "07 NOV", listeners: 1250159 },
    { date: "08 NOV", listeners: 1254848 },
    { date: "09 NOV", listeners: 1260089 },
    { date: "10 NOV", listeners: 1262901 },
    { date: "11 NOV", listeners: 1266974 },
    { date: "12 NOV", listeners: 1272095 },
    { date: "13 NOV", listeners: 1277002 },
    { date: "14 NOV", listeners: 1280960 },
    { date: "15 NOV", listeners: 1286663 },
    { date: "16 NOV", listeners: 1291908 },
    { date: "17 NOV", listeners: 1296844 },
    { date: "18 NOV", listeners: 1299610 },
    { date: "19 NOV", listeners: 1304050 },
    { date: "21 NOV", listeners: 1317035 },
    { date: "22 NOV", listeners: 1329361 },
    { date: "23 NOV", listeners: 1337242 },
    { date: "24 NOV", listeners: 1343147 },
    { date: "25 NOV", listeners: 1348207 },
    { date: "26 NOV", listeners: 1352010 },
    { date: "27 NOV", listeners: 1356222 },
    { date: "28 NOV", listeners: 1358501 },
    { date: "29 NOV", listeners: 1316038 },
    { date: "30 NOV", listeners: 1298565 },
    { date: "01 DIC", listeners: 1289964 },
    { date: "02 DIC", listeners: 1283022 },
    { date: "03 DIC", listeners: 1277456 },
    { date: "04 DIC", listeners: 1276231 }
]
    },

    
    lorna: {
        name: "LORNA",
        description: "LA REINA DEL PUNTO",
        image: "images/lorna.jpg",
        monthlyListeners: null,
        biography: "BIOGRAFÍA PRÓXIMAMENTE",
        topTracks: [],
        latestReleases: []
    },

    
xavibo: {
    name: "XAVIBO",
    description: "UNA FORMA DIFERENTE DE SENTIR",
    image: "images/xavibo.jpg",
    monthlyListeners: "421,5 mil",
    biography: "Xavibo es un artista mallorquín que ha construido su propio universo musical a través de letras cargadas de emociones, sensibilidad y experiencias personales. Su música mezcla sonidos urbanos con una forma muy íntima de contar historias, convirtiendo sentimientos como el amor, la nostalgia y el desamor en canciones con las que muchos pueden identificarse. Desde sus primeros temas hasta proyectos como CHROMATIC, Malfidela, El viaje de trece y Papel de Burbujas, ha desarrollado una identidad propia dentro de la escena musical española. Su evolución artística refleja una búsqueda constante de nuevas formas de expresarse sin perder su esencia. Una forma diferente de sentir.",
    topTracks: [],
    latestReleases: [
        "NO TE ENAMORES (2025)",
        "PAPEL DE BURBUJAS (2023)"
    ],
    discography: [
        {
            year: 2014,
            title: "PASOS EN FALSO",
            type: "DEBUT",
            date: "2014",
            image: "images/discography/xavibo-2014.jpg",
            link: "https://youtu.be/jijMPQD2r3k"
        },
        {
            year: 2015,
            title: "AHÍ ESTARÉ",
            type: "MEJOR CANCIÓN",
            date: "2015",
            image: "images/discography/xavibo-2015.jpg",
            link: "https://youtu.be/ZeQmL0rYUDg"
        },
        {
            year: 2016,
            title: "CHROMATIC - SI BROTARA GRIS",
            type: "EP DEBUT",
            date: "2016",
            image: "images/discography/xavibo-2016.jpg",
            link: "https://open.spotify.com/album/7blRcQmsRKBMOeks35fgbJ"
        },
        {
            year: 2017,
            title: "MIENTRAS DUELA",
            type: "MEJOR CANCIÓN",
            date: "2017",
            image: "images/discography/xavibo-2017.jpg",
            link: "https://www.youtube.com/watch?v=j-dsCaWeCOM"
        },
        {
            year: 2018,
            title: "MALFIDELA",
            type: "ÁLBUM DEBUT",
            date: "2018",
            image: "images/discography/xavibo-2018.jpg",
            link: "https://open.spotify.com/album/1NegTPh39UwYiCz1MStdPa"
        },
        {
            year: 2019,
            title: "NO VA A VOLVER",
            type: "MEJOR CANCIÓN",
            date: "2019",
            image: "images/discography/xavibo-2019.jpg",
            link: "https://open.spotify.com/album/1QizxipGiIMM7OpAbyHftc"
        },
        {
            year: 2020,
            title: "CONTIGO LOCA",
            type: "COLABORACIÓN",
            date: "2020",
            image: "images/discography/xavibo-2020.jpg",
            link: "https://open.spotify.com/album/4nrws3r5gRYurwDTLyQORF"
        },
        {
            year: 2021,
            title: "EL VIAJE DE TRECE",
            type: "MEJOR ÁLBUM",
            date: "2021",
            image: "images/discography/xavibo-2021.jpg",
            link: "https://open.spotify.com/album/2ZAx9OCUUo2CN4nRB3uD07"
        },
        {
            year: 2022,
            title: "TODO AZUL",
            type: "MEJOR CANCIÓN",
            date: "2022",
            image: "images/discography/xavibo-2022.jpg",
            link: "https://open.spotify.com/album/1nXiKaz7m2MUtgy7iOqypO"
        },
        {
            year: 2023,
            title: "PAPEL DE BURBUJAS",
            type: "MEJOR ÁLBUM",
            date: "2023",
            image: "images/discography/xavibo-2023.jpg",
            link: "https://open.spotify.com/album/24Xhdsa3kUc1BRa2iA9rO5",
            tracks: [
                "No todo se va",
                "Muy lejos (feat. Ivana, Hard GZ)",
                "Todo Azul",
                "Qué triste (feat. Hens)",
                "Las flores que me das",
                "Ganas de nada",
                "Necesito silencio",
                "Mientras tanto",
                "Agua al dolor (feat. Leo Rizzi)",
                "Viaje a Tokyo",
                "Cansado de estar triste (feat. Walls)",
                "TOC",
                "Caer con las hojas"
            ]
        },
        {
            year: 2024,
            title: "TERAPIA REMIX",
            type: "MEJOR REMIX",
            date: "2024",
            image: "images/discography/xavibo-2024.jpg",
            link: "https://open.spotify.com/album/3uNseXKMzM3Cl9GisbcUXz"
        },
        {
            year: 2025,
            title: "NO TE ENAMORES",
            type: "MEJOR ÁLBUM",
            date: "2025",
            image: "images/discography/xavibo-2025.jpg",
            link: "https://open.spotify.com/album/1buRxTf84LrnPrTEmDi7yo",
            tracks: [
                "No te enamores",
                "Adrede",
                "Tú qué tal",
                "Tanta vida",
                "Nadie se muere",
                "No es justo",
                "Lo malo de lo bueno",
                "Necesito dormir",
                "El brillo",
                "Niguls",
                "Poema sobre no amarse más",
                "Amor mío"
            ]
        },
        {
            year: 2026,
            title: "SENTIR ALGO",
            type: "MEJOR CANCIÓN",
            date: "2026",
            image: "images/discography/xavibo-2026.jpg",
            link: "https://open.spotify.com/album/2wKnDoHbtialKIPr5eYKXB"
        }
      ]
}
};

function openArtist(name) {

    const artist = artists[name];

    if (!artist) return;

    const profile = document.createElement("div");

    profile.className = "artist-profile";
    let listenersChart = "";

const history = artist.listenersHistory || [];

if (history.length > 1) {
    const chartMin = Math.min(...history.map(item => item.listeners));
    const chartMax = Math.max(...history.map(item => item.listeners));

   const points = history.map((item, index) => {
    const x = 10 + (index / (history.length - 1)) * 680;
    const y = 145 - ((item.listeners - chartMin) / (chartMax - chartMin || 1)) * 115;

    return `
        <circle
            cx="${x}"
            cy="${y}"
            r="6"
            fill="#b5ff00"
            stroke="#0b0b0f"
            stroke-width="2"
            class="listener-point"
            data-date="${item.date}"
            data-listeners="${item.listeners.toLocaleString("es-ES")}"
        />
    `;
}).join("");

    listenersChart = `
        <div class="listeners-chart">
            <p class="chart-label">AUDIENCE GROWTH</p>
            <h3>EVOLUCIÓN DE OYENTES.</h3>
            <svg viewBox="0 0 700 170" preserveAspectRatio="none">
                <line x1="10" y1="145" x2="690" y2="145" stroke="#33333d"/>
                <polyline points="${history.map((item, index) => {
    const x = 10 + (index / (history.length - 1)) * 680;
    const y = 145 - ((item.listeners - chartMin) / (chartMax - chartMin || 1)) * 115;
    return `${x},${y}`;
}).join(" ")}" fill="none" stroke="#a855f7" stroke-width="3"/>

${points}
            </svg>
            <div class="chart-dates">
                <span>${history[0].date}</span>
                <span>${history[history.length - 1].date}</span>
            </div>
        </div>
    `;
}
   profile.innerHTML = `
    <div class="artist-profile-content">
        <button class="close-profile">✕</button>

        <p>TRACKER ARTIST PROFILE</p>

        <img src="${artist.image}" alt="${artist.name}" class="profile-artist-image">

        <h2>${artist.name}</h2>
        <h3>${artist.description}</h3>

        <div class="profile-listeners">
            <strong>${artist.monthlyListeners ?? "PENDIENTE"}</strong>
            <span>OYENTES MENSUALES</span>
        </div>
        ${listenersChart}
        <div class="profile-section">
            <h3>BIOGRAFÍA</h3>
            <p>${artist.biography}</p>
        </div>


        <div class="profile-section">
    <h3>ÚLTIMOS LANZAMIENTOS</h3>
    <div class="latest-releases">
        ${artist.discography?.slice().sort((a, b) => b.year - a.year).slice(0, 2).map(item => `
            <div class="latest-release-item">
                <img src="${item.image}" alt="${item.title}">
                <div>
                    <h4>${item.title}</h4>
                    <p>${item.year} · ${item.type}</p>
                    <a href="${item.link}" target="_blank" rel="noopener noreferrer">ESCUCHAR ↗</a>
                </div>
            </div>
        `).join("") || "<p>PRÓXIMAMENTE</p>"}
    </div>
</div>
        <div class="profile-discography">

    <p class="discography-label">TRACKER ARCHIVE</p>

<div class="discography-header">
    <h3>DISCOGRAFÍA.</h3>
    <button class="complete-discography" onclick="openCompleteDiscography('${name}')">
        COMPLETA ↗
    </button>
</div>

    ${artist.discography?.length ? artist.discography.map(item => `
       <div class="discography-item">

    <img src="${item.image}" alt="${item.title}" class="discography-cover">

    <span class="discography-year">${item.year}</span>

    <div class="discography-info">
        <h4>${item.title}</h4>
        <p>${item.date}</p>
        <span class="discography-type">${item.type}</span>
    </div>

    <div class="discography-actions">

        ${item.link?.includes("open.spotify.com/album/") ? `
            <button class="play-album-here" data-spotify="${item.link.split("/album/")[1].split("?")[0]}">
                ESCUCHAR AQUÍ ▶
            </button>
        ` : ""}

        ${item.link ? `
            <a href="${item.link}" target="_blank" rel="noopener noreferrer">
                SPOTIFY ↗
            </a>
        ` : ""}

    </div>

    <div class="album-player" hidden></div>
    ${item.tracks?.length ? `
    <div class="album-tracklist">
        <button class="toggle-tracklist">
            VER CANCIONES (${item.tracks.length}) +
        </button>
        <ol>
            ${item.tracks.map(track => `<li>${track}</li>`).join("")}
        </ol>
    </div>
` : ""}

</div>
    `).join("") : "<p>DISCÓGRAFÍA PRÓXIMAMENTE</p>"}

</div>
    </div>
`;

    document.body.appendChild(profile)
    // DESPLEGAR LISTAS DE CANCIONES
profile.querySelectorAll(".toggle-tracklist").forEach(button => {
    button.addEventListener("click", () => {
        const tracklist = button.closest(".album-tracklist");
        tracklist.classList.toggle("open");

        const isOpen = tracklist.classList.contains("open");
        const total = tracklist.querySelectorAll("li").length;

        button.textContent = isOpen
            ? `OCULTAR CANCIONES ↑`
            : `VER CANCIONES (${total}) +`;
    });
});
    // REPRODUCTOR DE ALBUMES MDA

profile.querySelectorAll(".play-album-here").forEach(button => {

    button.addEventListener("click", () => {

        const albumId = button.dataset.spotify;
const player = button.closest(".discography-item").querySelector(".album-player");

        // Cerrar otros reproductores
        profile.querySelectorAll(".album-player").forEach(other => {
            if (other !== player) {
                other.hidden = true;
                other.innerHTML = "";
            }
        });

        const isOpen = !player.hidden;

        if (isOpen) {
            player.hidden = true;
            player.innerHTML = "";
            button.textContent = "ESCUCHAR AQUÍ ▶";
            return;
        }

        player.innerHTML = `
            <iframe
                src="https://open.spotify.com/embed/album/${albumId}?utm_source=generator"
                width="100%"
                height="352"
                frameborder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy">
            </iframe>
        `;

        player.hidden = false;
        button.textContent = "CERRAR REPRODUCTOR ✕";

    });

});
    const chart = profile.querySelector(".listeners-chart");

if (chart) {
    const tooltip = document.createElement("div");
    tooltip.className = "chart-tooltip";
    chart.appendChild(tooltip);

    chart.querySelectorAll(".listener-point").forEach(point => {
        point.addEventListener("mouseenter", () => {
            tooltip.innerHTML = `
                <strong>${point.dataset.listeners}</strong>
                <span>${point.dataset.date} · OYENTES MENSUALES</span>
            `;
            tooltip.style.display = "block";
        });

        point.addEventListener("mousemove", event => {
            const rect = chart.getBoundingClientRect();
            tooltip.style.left = `${event.clientX - rect.left}px`;
            tooltip.style.top = `${event.clientY - rect.top - 55}px`;
        });

        point.addEventListener("mouseleave", () => {
            tooltip.style.display = "none";
        });
    });
}

    profile.querySelector(".close-profile").addEventListener("click", () => {
        profile.remove();
    });
}

// TRACKER COMPLETE DISCOGRAPHY

function openCompleteDiscography(name) {

    const completeDiscographies = {
    mda: [
        {
            year: 2016,
             month: "FEBRERO",
            title: "MDA x Don Gotti",
            image: "images/discografia/mda/mda-2016.jpg",
            link: "https://www.youtube.com/watch?v=JeIjHE8Gptc"
        },
        {
            year: 2017,
             month: "OCTUBRE",
            title: "¥AV€¥A📼",
            image: "images/discografia/mda/mda-2017.jpg",
            link: "https://www.youtube.com/watch?v=MI8bLMUFTH4"
        },
        {
            year: 2018,
             month: "SEPTIEMBRE",
            title: "STORM",
            image: "images/discografia/mda/mda-2018.jpg",
            link: "https://www.youtube.com/watch?v=u6vdrJjIm0s"
        },
        {
            year: 2019,
             month: "JULIO",
            title: "ATEMPORAL",
            image: "images/discografia/mda/mda-2019.jpg",
            link: "https://open.spotify.com/album/43HfKauuzgekoXYS3uYfFp"
        },
        {
            year: 2020,
             month: "SEPTIEMBRE",
            title: "JET LAG (ATEMPORAL 2)",
            image: "images/discografia/mda/mda-2020.jpg",
            link: "https://open.spotify.com/album/1p9iuEcOShanyKXL3mUBjb"
        },
        {
            year: 2021,
             month: "NOVIEMBRE",
            title: "^^7^",
            image: "images/discografia/mda/mda-2021.jpg",
            link: "https://open.spotify.com/album/4luzAzPHeDTx8bElxQ4zYY"
        },
        {
            year: 2022,
             month: "JULIO",
            title: "INTELIGENCIA ARTIFICIAL",
            image: "images/discografia/mda/mda-2022.jpg",
            link: "https://open.spotify.com/album/2L5ojEWG3NUH9pxTRhWFEn"
        },
        {
            year: 2023,
             month: "JUNIO",
            title: "^^7^ ii",
            image: "images/discografia/mda/mda-2023.jpg",
            link: "https://open.spotify.com/album/5uFeZD2kxLEknswgQmvOcF"
        },
        {
            year: 2024,
             month: "MARZO",
            title: "LATENCIA EMOCIONAL",
            image: "images/discografia/mda/mda-2024.jpg",
            link: "https://open.spotify.com/album/52sXPLbPzr7AMm092zZXzn"
        },
        {
            year: 2025,
             month: "FEBRERO",
            title: "/\\/\\OLLY \\/\\/ORLD",
            image: "images/discografia/mda/mda-2025.jpg",
            link: "https://open.spotify.com/album/2whRcPzJX4eN0r2tcgPY4e"
        },
        {
            year: 2026,
             month: "OCTUBRE",
            title: "MIL DÍAS AMANDO",
            image: "images/discografia/mda/mda-2026.jpg",
            link: "https://open.spotify.com/album/2yKzBxdZG8jv0amIVtCtBP"
        }
    ]
};

    const tracks = completeDiscographies[name] || [];

    const years = [...new Set(tracks.map(track => track.year))]
        .sort((a, b) => a - b);

    const archive = document.createElement("div");
    archive.className = "complete-discography-window";

    archive.innerHTML = `
        <div class="complete-discography-content">
            <button class="close-complete-discography">✕</button>

            <p>TRACKER COMPLETE ARCHIVE</p>
            <h2>${name.toUpperCase()}</h2>
            <h3>TODAS LAS CANCIONES.</h3>

            ${years.length ? years.map(year => `
                <div class="complete-year">
                    <h4>${year} · ${tracks.find(track => track.year === year)?.month || ""}</h4>

                    ${tracks.filter(track => track.year === year).map((track, index) => `
                        <div class="complete-track">

                            ${track.image ? `<img src="${track.image}" alt="${track.title}" class="complete-track-cover">` : ""}

                            <span class="complete-track-number">${index + 1}.</span>

                            <div class="complete-track-info">
                                <strong>${track.title}</strong>
                                <small>${track.year}</small>
                            </div>

                            ${track.link?.includes("open.spotify.com/album/") ? `
    <button class="play-complete-album" data-spotify="${track.link.split("/album/")[1].split("?")[0]}">
        ESCUCHAR AQUÍ ▶
    </button>
` : ""}

${track.link ? `
    <a href="${track.link}" target="_blank" rel="noopener noreferrer">
        SPOTIFY ↗
    </a>
` : ""}

<div class="complete-album-player" hidden></div>

                        </div>
                    `).join("")}
                </div>
            `).join("") : "<p>EL ARCHIVO COMPLETO SE ESTÁ PREPARANDO.</p>"}
        </div>
    `;

    document.body.appendChild(archive);
    // REPRODUCTOR EN DISCOGRAFÍA COMPLETA

archive.querySelectorAll(".play-complete-album").forEach(button => {

    button.addEventListener("click", () => {

        const albumId = button.dataset.spotify;
        const player = button.closest(".complete-track").querySelector(".complete-album-player");

        const isOpen = !player.hidden;

        if (isOpen) {
            player.hidden = true;
            player.innerHTML = "";
            button.textContent = "ESCUCHAR AQUÍ ▶";
            return;
        }

        archive.querySelectorAll(".complete-album-player").forEach(other => {
            other.hidden = true;
            other.innerHTML = "";
        });

        archive.querySelectorAll(".play-complete-album").forEach(otherButton => {
            otherButton.textContent = "ESCUCHAR AQUÍ ▶";
        });

        player.innerHTML = `
            <iframe
                src="https://open.spotify.com/embed/album/${albumId}?utm_source=generator"
                width="100%"
                height="352"
                frameborder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy">
            </iframe>
        `;

        player.hidden = false;
        button.textContent = "CERRAR REPRODUCTOR ✕";

    });

});

    archive.querySelector(".close-complete-discography")
        .addEventListener("click", () => archive.remove());
}
// ABRIR Y CERRAR PLAYLISTS TRACKER

const togglePlaylists = document.getElementById("togglePlaylists");
const trackerPlaylists = document.getElementById("trackerPlaylists");

if (togglePlaylists && trackerPlaylists) {

    togglePlaylists.addEventListener("click", () => {

        const isOpen = trackerPlaylists.style.display === "block";

        trackerPlaylists.style.display = isOpen ? "none" : "block";

        togglePlaylists.textContent = isOpen
            ? "DESCUBRIR PLAYLISTS →"
            : "OCULTAR PLAYLISTS ↑";

    });

}