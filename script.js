const destinations = {
goa: {
places: [
{name:"Baga Beach", rating:4.5, img:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"},
{name:"Fort Aguada", rating:4.3, img:"https://images.unsplash.com/photo-1596422846543-75c6fc197f07"}
],
hotels: [
{name:"Taj Resort Goa", rating:4.7, img:"https://images.unsplash.com/photo-1566073771259-6a8506099945"},
{name:"Holiday Inn Goa", rating:4.4, img:"https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"}
],
hidden: [
{name:"Butterfly Beach", rating:4.6, img:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"}
]
},

jaipur: {
places: [
{name:"Hawa Mahal", rating:4.6, img:"https://images.unsplash.com/photo-1599661046827-dacff0d3b9d5"},
{name:"Amber Fort", rating:4.7, img:"https://images.unsplash.com/photo-1609948543911-5c06a3b9d5e4"}
],
hotels: [
{name:"Rambagh Palace", rating:4.8, img:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"}
],
hidden: [
{name:"Panna Meena Stepwell", rating:4.5, img:"https://images.unsplash.com/photo-1627894483216-2138af692e32"}
]
},

kolkata: {
places: [
{name:"Victoria Memorial", rating:4.6, img:"https://images.unsplash.com/photo-1580655653885-65763b2597d0"},
{name:"Howrah Bridge", rating:4.5, img:"https://images.unsplash.com/photo-1590075865003-e48277faa558"}
],
hotels: [
{name:"ITC Royal Bengal", rating:4.7, img:"https://images.unsplash.com/photo-1566073771259-6a8506099945"}
],
hidden: [
{name:"Princep Ghat", rating:4.6, img:"https://images.unsplash.com/photo-1590075865003-e48277faa558"}
]
}
};

let currentData = null;

function searchDestination() {
const input = document.getElementById("searchInput").value.toLowerCase();
const results = document.getElementById("results");
const filters = document.getElementById("filterButtons");

results.innerHTML = "";

if(destinations[input]) {
currentData = destinations[input];
filters.classList.remove("hidden");
displayResults("all");
} else {
results.innerHTML = "<h2 style='text-align:center'>No destination found</h2>";
}
}

function displayResults(type) {
const results = document.getElementById("results");
results.innerHTML = "";

if(type === "all" || type === "places")
createCards(currentData.places,"Tourist Place");

if(type === "all" || type === "hotels")
createCards(currentData.hotels,"Hotel");

if(type === "all" || type === "hidden")
createCards(currentData.hidden,"Hidden Gem");
}

function createCards(items,label) {
const results = document.getElementById("results");

items.forEach(item=>{
const card = document.createElement("div");
card.className = "card";

card.innerHTML = `
<img src="${item.img}">
<div class="card-content">
<h3>${item.name}</h3>
<p>${label}</p>
<p class="rating">⭐ ${item.rating}</p>
</div>
`;

results.appendChild(card);
});
}

function filterResults(type) {
displayResults(type);
}