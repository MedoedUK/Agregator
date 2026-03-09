const map = L.map('map').setView([53.2833, 69.3833], 13);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

let markers = [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

let allMarkersVisible = false;

const icons = {
    food: L.icon({
        iconUrl: "images/marker_food.png",
        iconSize: [38, 52.95],
        iconAnchor: [19, 52.95],
        popupAnchor: [0, -53]
    }),

    fun: L.icon({
        iconUrl: "images/marker_fun.png",
        iconSize: [38, 52.95],
        iconAnchor: [19, 52.95],
        popupAnchor: [0, -53]
    }),

    sport: L.icon({
        iconUrl: "images/marker_sport.png",
        iconSize: [38, 52.95],
        iconAnchor: [19, 52.95],
        popupAnchor: [0, -53]
    }),

    other: L.icon({
        iconUrl: "images/marker_other.png",
        iconSize: [38, 52.95],
        iconAnchor: [19, 52.95],
        popupAnchor: [0, -53]
    })
};


/*      {
            name: "",
            type: "",
            category: "",
            discount: "",
            coords: [],
            address: ""
        },
*/

const places = {
    food: [
        {
            name: "Хруст",
            type: "food",
            category: "Кафе",
            discount: "Скидка -30%",
            coords: [53.269657, 69.411352],
            address: "ул. Оразбека Куанышева 196/1"
        },
        
        {
            name: "Додо Пицца",
            type: "food",
            category: "Пиццерия",
            discount: "Комбо Рамадан-4400тг", 
            coords: [53.284133, 69.373542], 
            address: "ул. Абая 78"
        },
        
        {
            name: "BlackБери",
            type: "food",
            category: "Кофейня",
            discount: "Скидка после 21:00", 
            coords: [53.278109, 69.389072], 
            address: "ул. Назарбаева 100"
        },

        {
            name: "Caffein",
            type: "food",
            category: "Кофейня",
            discount: "Кофе по скидке 9:00-11:00", 
            coords: [53.283922, 69.371987], 
            address: "ул. Абая Кунанбаева 78"}
    ],
    fun: [
        {
            name: "Cinema Alem",
            type: "fun",
            category: "Кинотетр",
            discount: "Скидка -30%",  
            coords: [53.285521, 69.374988], 
            address: "ул. Сагдиева 34"},
        {
            name: "BURO",
            type: "fun",
            category: "Компьютерный клуб",
            discount: "Скидка -10%",  
            coords: [53.28367, 69.365447], 
            address: "ул. Абая Кунанбаева 53"},
            
    ],
    sport: [
        {
            name: "Kokshe Table Tennis",
            type: "sport",
            category: "Зал для настольного тенниса",
            discount: "Скидка -20%",  
            coords: [53.271374, 69.432702], 
            address: "мкр. Юбилейный 11"},
        {
            name: "Бурабай", 
            type: "sport",
            category: "Спорт-комплекс",
            discount: "Студентам скидки", 
            coords: [53.276853, 69.40615], 
            address: "ул. Талгата Бегельдинова 83"},
        {
            name: "Invictus GO",
            type: "sport", 
            category: "Фитнес зал",
            discount: "Студентам скидки", 
            coords: [53.276393, 69.403775], 
            address: "ул. Жумабека Ташенова 107"}
    ],
    other: [
        {
            name: "Рахмет", 
            type: "other",
            category: "Секонд-хенд",
            discount: "Скидки до -90%", 
            coords: [53.283843, 69.391912], 
            address: "ул. Ауельбекова 126"},
        {
            name: "Uniq center", 
            type: "other",
            category: "Библиотека",
            discount: "Скидка -10%", 
            coords: [53.279685, 69.386919], 
            address: "ул. Рахимбека Сабатаева 120"},
        {
            name: "Bolashaq Saraiy", 
            type: "other",
            category: "Образовательный центр/кружки",
            discount: "Бесплатные кружки", 
            coords: [53.312725, 69.381855], 
            address: "ул. Микрорайон Коктем 9/1"},
        {
            name: "Aqmola hub", 
            type: "other",
            category: "​Региональный технопарк",
            discount: "Студентам бесплатно", 
            coords: [53.288848, 69.370424], 
            address: "ул. Юрия Гагарина 7 | 5 этаж"}
    ]
};

function saveFavorites() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
}

function clearMarkers() {
    markers.forEach(marker => map.removeLayer(marker));
    markers = [];
    document.getElementById("addressList").innerHTML = "";
}

function isFavorite(place) {
    return favorites.some(f => f.name === place.name);
}

function toggleFavorite(place, starElement) {
    const index = favorites.findIndex(f => f.name === place.name);

    if (index === -1) {
        favorites.push(place);
        starElement.classList.add("active");
    } else {
        favorites.splice(index, 1);
        starElement.classList.remove("active");
    }

    saveFavorites();
}

function showCategory(category) {
    clearMarkers();

    places[category].forEach(place => {

        const marker = L.marker(place.coords, {
    icon: icons[category]
})
            .addTo(map)
            .bindPopup(`
            <div class="popup-title">${place.name}</div>
            <div class="popup-category">${place.category}</div>
            <div class="popup-discount">${place.discount}</div>
            <div class="popup-address">${place.address}</div>
        `);

        markers.push(marker);

        const div = document.createElement("div");
        div.className = "address-item";

        const text = document.createElement("div");
        text.className = "address-text";
        text.innerHTML = `
        <div style="font-weight: bold;">${place.name}</div>
        <div style="font-size:12px; color:#666;">${place.category}</div>
        <div style="color:#7C3AED; font-size:13px; margin:4px 0;">
            ${place.discount}
        </div>
        <div style="font-size:12px; color:#444;">
            ${place.address}
        </div>
    `;

        const star = document.createElement("span");
        star.className = "favorite-star";
        star.innerHTML = "★";

        if (isFavorite(place)) {
            star.classList.add("active");
        }

        star.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleFavorite(place, star);
        });

        div.appendChild(text);
        div.appendChild(star);

        div.addEventListener("click", () => {
            map.flyTo(place.coords, 16, {
        animate: true,
        duration: 0.8
    });
            marker.openPopup();
        });

        document.getElementById("addressList").appendChild(div);
    });
}

function openFavorites() {
    document.getElementById("categoriesBlock").style.display = "none";
    document.getElementById("favoritesBlock").style.display = "block";
    renderFavorites();
}

function closeFavorites() {
    document.getElementById("favoritesBlock").style.display = "none";
    document.getElementById("categoriesBlock").style.display = "block";
}

function renderFavorites() {
    const container = document.getElementById("favoritesList");
    container.innerHTML = "";

    favorites.forEach(place => {

        const div = document.createElement("div");
        div.className = "address-item";

        const text = document.createElement("div");
        text.className = "address-text";

        text.innerHTML = `
            <div style="font-weight: bold;">${place.name}</div>
            <div style="font-size:12px; color:#666;">${place.category}</div>
            <div style="color:#7C3AED; font-size:13px; margin:4px 0;">
                ${place.discount}
            </div>
            <div style="font-size:12px; color:#444;">
                ${place.address}
            </div>
        `;

        const removeStar = document.createElement("span");
        removeStar.className = "favorite-star active";
        removeStar.innerHTML = "★";

        removeStar.addEventListener("click", (e) => {
            e.stopPropagation();
            favorites = favorites.filter(f => f.name !== place.name);
            saveFavorites();
            renderFavorites();
        });

        div.appendChild(text);
        div.appendChild(removeStar);

        div.addEventListener("click", () => {
            map.flyTo(place.coords, 16, {
            animate: true,
            duration: 0.8
        });
            clearMarkers();

            const marker = L.marker(place.coords, {
                icon: icons[place.type]
            })
            .addTo(map)
            .bindPopup(`
                <div class="popup-title">${place.name}</div>
                <div class="popup-category">${place.category}</div>
                <div class="popup-discount">${place.discount}</div>
                <div class="popup-address">${place.address}</div>
            `)
            .openPopup();

            markers.push(marker);
        });

        container.appendChild(div);
    });
}

function toggleAllMarkers() {

    const button = document.querySelector(".show-all-btn");

    if (!allMarkersVisible) {

        clearMarkers();

        Object.keys(places).forEach(category => {

            places[category].forEach(place => {

                const marker = L.marker(place.coords, {
                    icon: icons[category]
                })
                .addTo(map)
                .bindPopup(`
                    <div class="popup-title">${place.name}</div>
                    <div class="popup-category">${place.category}</div>
                    <div class="popup-discount">${place.discount}</div>
                    <div class="popup-address">${place.address}</div>
                `);

                markers.push(marker);

                const div = document.createElement("div");
                div.className = "address-item";

                const text = document.createElement("div");
                text.className = "address-text";

                text.innerHTML = `
                    <div style="font-weight: bold;">${place.name}</div>
                    <div style="font-size:12px; color:#666;">${place.category}</div>
                    <div style="color:#7C3AED; font-size:13px; margin:4px 0;">
                        ${place.discount}
                    </div>
                    <div style="font-size:12px; color:#444;">
                        ${place.address}
                    </div>
                `;

                const star = document.createElement("span");
                star.className = "favorite-star";
                star.innerHTML = "★";

                if (isFavorite(place)) {
                    star.classList.add("active");
                }

                star.addEventListener("click", (e) => {
                    e.stopPropagation();
                    toggleFavorite(place, star);
                });

                div.appendChild(text);
                div.appendChild(star);

                div.addEventListener("click", () => {
                    map.flyTo(place.coords, 16, {
                        animate: true,
                        duration: 0.8
                    });
                    marker.openPopup();
                });

                document.getElementById("addressList").appendChild(div);

            });

        });

        allMarkersVisible = true;
        button.classList.add("active");

    } else {

        clearMarkers();
        allMarkersVisible = false;
        button.classList.remove("active");

    }
}