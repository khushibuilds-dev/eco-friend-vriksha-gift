let currentCategory = "All";
let filteredList = [...ALL_PLANTS];
let visibleCount = 12;

function setCategory(category, btnElement) {
    currentCategory = category;
    
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    btnElement.classList.add("active");

    filterPlants();
}

function filterPlants() {
    const searchText = document.getElementById("searchInput").value.toLowerCase();

    filteredList = ALL_PLANTS.filter(plant => {
        const matchesCategory = (currentCategory === "All") || (plant.category === currentCategory);
        const matchesSearch = plant.name.toLowerCase().includes(searchText);
        return matchesCategory && matchesSearch;
    });

    visibleCount = 12;
    renderShopPlants();
}


function renderShopPlants() {
  const grid = document.getElementById("shopPlantsGrid");
  const resultCount = document.getElementById("resultCount");
  const loadMoreBtn = document.getElementById("loadMoreBtn");

  // Upar total count likhna
  resultCount.innerText = `Showing ${Math.min(visibleCount, filteredList.length)} of ${filteredList.length} plants`;

  // Sirf visibleCount (12, 24, 36...) jitne plants nikalna
  const plantsToShow = filteredList.slice(0, visibleCount);

  grid.innerHTML = "";

  if (plantsToShow.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #52796f; padding: 40px;">Koi plant nahi mila! Kuch aur search karein 🌱</p>`;
    loadMoreBtn.style.display = "none";
    return;
  }

  plantsToShow.forEach(plant => {
    grid.innerHTML += `
      <div class="plant-card">
        <img src="${plant.image}" alt="${plant.name}" />
        <div class="plant-info">
          <span class="plant-category">${plant.category}</span>
          <h3 class="plant-title">${plant.name}</h3>
          <div class="plant-price">₹${plant.price}</div>
          <div class="card-actions">
            <button class="btn btn-primary" onclick="addToCart(${plant.id})">Add to Cart</button>
            <button class="btn btn-gift" onclick="giftThisTree(${plant.id})">🎁 Gift Tree</button>
          </div>
        </div>
      </div>
    `;
  });

  // Agar saare plants dikh chuke hain toh Load More button chhupa do
  if (visibleCount >= filteredList.length) {
    loadMoreBtn.style.display = "none";
  } else {
    loadMoreBtn.style.display = "inline-block";
  }
}

// 4. Load More button dabane par 12 aur plants dikhana
function loadMorePlants() {
  visibleCount += 12;
  renderShopPlants();
}

// 5. Add to Cart Function (Login Check ke saath)
function addToCart(plantId) {
  const user = getCurrentUser();
  if (!user) {
    alert("Plant kharidne ke liye pehle Login karein! 🌱");
    window.location.href = "login.html";
    return;
  }

  const plant = ALL_PLANTS.find(p => p.id === plantId);
  let cart = JSON.parse(localStorage.getItem("vrikshaCart")) || [];

  const existingItem = cart.find(item => item.id === plantId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...plant, qty: 1 });
  }

  localStorage.setItem("vrikshaCart", JSON.stringify(cart));
  updateNavbar(); // Navbar par Cart count turant update hoga
  alert(`"${plant.name}" aapke Cart mein add ho gaya hai! 🛒`);
}

// 6. Gift Tree Function (Certificate Page par bhejna)
function giftThisTree(plantId) {
  const user = getCurrentUser();
  if (!user) {
    alert("Ped gift karne aur Certificate pane ke liye pehle Login karein! 🎁");
    window.location.href = "login.html";
    return;
  }

  const plant = ALL_PLANTS.find(p => p.id === plantId);
  localStorage.setItem("selectedGiftPlant", JSON.stringify(plant));
  window.location.href = "gift-certificate.html";
}

// Page khulte hi pehle 12 plants dikhao
document.addEventListener("DOMContentLoaded", renderShopPlants);

