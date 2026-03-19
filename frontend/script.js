// =========================
// INIT MAP
// =========================
let map = L.map('map').setView([28.6139, 77.2090], 10);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

let marker;

// =========================
// LOAD LOCATIONS
// =========================
fetch('http://127.0.0.1:5000/locations')
.then(res => res.json())
.then(data => {
    let select = document.getElementById("location");

    data.forEach(loc => {
        let option = document.createElement("option");
        option.value = loc;
        option.text = loc;
        select.appendChild(option);
    });
});

// =========================
// SMART BEDROOM SUGGESTION
// =========================
document.getElementById("area").addEventListener("input", function () {
    let area = parseFloat(this.value);
    let bedroomField = document.getElementById("bedrooms");

    if (!area) return;

    if (area < 400) bedroomField.value = 1;
    else if (area < 800) bedroomField.value = 2;
    else if (area < 1200) bedroomField.value = 3;
    else if (area < 1800) bedroomField.value = 4;
    else bedroomField.value = 5;
});

// =========================
// VALIDATION
// =========================
function validateInputs(area, bedrooms) {

    area = parseFloat(area);
    bedrooms = parseInt(bedrooms);

    if (!area || !bedrooms) {
        alert("⚠️ Enter valid values!");
        return false;
    }

    if (area < 300 && bedrooms > 2) {
        alert("⚠️ Too many bedrooms for small area!");
        return false;
    }

    if (area > 2000 && bedrooms < 2) {
        alert("⚠️ Too few bedrooms for large area!");
        return false;
    }

    if (bedrooms > 5) {
        alert("⚠️ Maximum 5 bedrooms allowed!");
        return false;
    }

    return true;
}

// =========================
// CLEAN LOCATION FOR MAP
// =========================
function cleanLocationForMap(location) {

    location = location.toLowerCase();

    if (location.includes("vasant kunj")) return "Vasant Kunj Delhi India";
    if (location.includes("uttam nagar")) return "Uttam Nagar Delhi India";
    if (location.includes("dwarka")) return "Dwarka Delhi India";
    if (location.includes("rohini")) return "Rohini Delhi India";
    if (location.includes("johri farm")) return "Johri Farm Delhi India";
    if (location.includes("lajpat")) return "Lajpat Nagar Delhi India";
    if (location.includes("saket")) return "Saket Delhi India";

    return location + " Delhi India";
}

// =========================
// GEOCODING
// =========================
function getCoordinates(location, callback) {

    let cleanLoc = cleanLocationForMap(location);

    fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${cleanLoc}`)
    .then(res => res.json())
    .then(data => {
        if (data.length > 0) {
            callback(parseFloat(data[0].lat), parseFloat(data[0].lon));
        } else {
            document.getElementById("selectedLocation").innerText =
                "📍 Location: " + location + " (approx)";
            callback(28.6139, 77.2090);
        }
    })
    .catch(err => {
        console.error("Geo error:", err);
        callback(28.6139, 77.2090);
    });
}

// =========================
// PREDICT FUNCTION
// =========================
function predict() {

    let btn = document.querySelector("button");
    btn.disabled = true;

    document.getElementById("loading").style.display = "block";

    let area = document.getElementById("area").value;
    let bedrooms = document.getElementById("bedrooms").value;
    let location = document.getElementById("location").value;

    if (!validateInputs(area, bedrooms)) {
        btn.disabled = false;
        document.getElementById("loading").style.display = "none";
        return;
    }

    // Amenities
    let gym = document.getElementById("gym").checked ? 1 : 0;
    let pool = document.getElementById("pool").checked ? 1 : 0;
    let lift = document.getElementById("lift").checked ? 1 : 0;
    let security = document.getElementById("security").checked ? 1 : 0;
    let power = document.getElementById("power").checked ? 1 : 0;
    let parking = document.getElementById("parking").checked ? 1 : 0;

    let amenitiesCount = gym + pool + lift + security + power + parking;

    if (amenitiesCount >= 5 && area < 800) {
        alert("⚠️ Too many amenities for small property!");
        btn.disabled = false;
        document.getElementById("loading").style.display = "none";
        return;
    }

    let data = {
        area,
        bedrooms,
        resale: document.getElementById("resale").value,
        location,
        gym,
        pool,
        lift,
        security,
        powerbackup: power,
        parking
    };

    // =========================
    // API CALL
    // =========================
    fetch('http://127.0.0.1:5000/predict', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(response => {

        document.getElementById("loading").style.display = "none";

        let price = response.predicted_price;

        // 💰 PRICE RANGE
        let min = price * 0.9;
        let max = price * 1.1;

        document.getElementById("price").innerText =
            `💰 ₹ ${Math.round(min).toLocaleString()} - ${Math.round(max).toLocaleString()}`;

        // 🎯 CATEGORY
        let type = price < 3000000 ? "🟢 Budget"
                  : price < 8000000 ? "🟡 Mid-range"
                  : "🔴 Premium";

        document.getElementById("priceType").innerText = type;

        document.getElementById("selectedLocation").innerText =
            "📍 Location: " + location;

        // 📍 MAP UPDATE
        getCoordinates(location, (lat, lon) => {

            map.setView([lat, lon], 13);

            if (marker) map.removeLayer(marker);

            marker = L.marker([lat, lon]).addTo(map)
                .bindPopup(location)
                .openPopup();
        });

        // 📜 SCROLL TO RESULT
        document.querySelector(".right-panel").scrollIntoView({
            behavior: "smooth"
        });

        btn.disabled = false;
    })
    .catch(err => {
        console.error("FULL ERROR:", err);
        alert("❌ Error connecting to server");

        btn.disabled = false;
        document.getElementById("loading").style.display = "none";
    });
}