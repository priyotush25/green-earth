const categoryContainer = document.getElementById("category-container");
const plantsContainer = document.getElementById("card-container");

loadCategory = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => displayCategory(data.categories));
};

displayCategory = (categories) => {
  categories.forEach((category) => {
    categoryContainer.innerHTML += `<li id=${category.id} class="btn w-auto lg:w-full category-btn justify-start border-none"> ${category.category_name} </li>`;
  });

  // default category select
  categoryContainer.childNodes[5].classList.add("bg-green-500");

  // click event listener
  categoryContainer.addEventListener("click", (e) => {
    const allLi = document.querySelectorAll("li");

    allLi.forEach((li) => {
      li.classList.remove("bg-green-500");
    });

    if (e.target.localName === "li") {
      e.target.classList.add("bg-green-500");
      loadPlantByCategory(e.target.id);
    }
  });
};

loadPlantByCategory = (categoryId) => {
  fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`)
    .then((res) => res.json())
    .then((data) => displayPlants(data.plants));
};

displayPlants = (plants) => {
  plantsContainer.innerHTML = "";

  plants.forEach((plant) => {
    plantsContainer.innerHTML += `
     <div class="card bg-base-100 w-full shadow-sm">
  <figure class="px-4 pt-4">
    <img
      src="${plant.image}"
      alt="Shoes" class="h-46 w-full object-cover rounded-lg"/>
  </figure>
  <div class="card-body">
    <h2 class="card-title">${plant.name}</h2>
    <p>${plant.description}</p>
     <div class="card-actions justify-between">
      <div class="px-3 py-2 rounded-full bg-[#DCFCE7]">${plant.category}</div>
      <div class="font-semibold text-xl">৳ <span>${plant.price}</span> </div>
    </div>
    <div class="card-actions justify-end">
      <button class="btn rounded-full bg-[#15803D] text-white w-full">Add to Cart</button>
    </div>
  </div>
</div>
    
    `;
  });
};

// bookmark section

const cardContainer = document.getElementById("card-container");
const cardHistory = document.getElementById("card-history");
const totalBalanceEl = document.getElementById("total-balance");
const historyCard = document.querySelectorAll(".history-card");

let totalBalance = 0;

cardContainer.addEventListener("click", (e) => {
  if (e.target.localName === "button") {
    const parent = e.target.closest(".card-body");

    const title = parent.querySelector(".card-title").innerText;
    const price = parent.querySelector("span").innerText;

    const convertPrice = parseFloat(price);

    cardHistory.innerHTML += `
    
     <div class="history-card  w-full p-5 rounded-lg bg-[#F0FDF4] flex items-center justify-between">
     <div>
       <p class="font-semibold">${title}</p>
       <p class="font-normal text-[#1F293760] text-lg">${price}</p>
     </div>
     <button class="text-[#8C8C8C]">
     <i class="fa-solid fa-xmark"></i>
     </button>
                  
      </div>

    
    `;

    totalBalance += convertPrice;
    totalBalanceEl.innerText = totalBalance;
  }
});

// delete history
cardHistory.addEventListener("click", (e) => {
  if (e.target.closest("button")) {
    const item = e.target.closest(".history-card");

    const itemPrice = parseInt(item.childNodes[1].childNodes[3].innerText);

    totalBalance -= itemPrice;
    totalBalanceEl.innerText = totalBalance;

    item.remove();
  }
});

loadCategory();
loadPlantByCategory("1");
