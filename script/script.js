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
     <div class="p-4 rounded-lg bg-white">
            <img src="${plant.image}" alt="" class="rounded-lg w-[320px] h-[187px] bg-cover" />
            <div>
              <h3 class="text-lg font-semibold text-[#1F2937] mt-2">${plant.name}</h3>
              <p class="text-sm font-normal text-[#1F2937] mb-3">
              ${plant.description}
              </p>
              <div class="flex justify-between items-center mb-4">
                <button class="btn rounded-full bg-[#DCFCE7] text-[#15803D]">
                  Fruit Tree
                </button>
                <p class="text-lg font-bold">৳ ${plant.price}</p>
              </div>
            </div>
            <button
              class="btn rounded-full w-full font-bold text-white bg-[#15803D]"
            >
              Add to Cart
            </button>
          </div>
    
    `;
  });
};

loadCategory();
loadPlantByCategory("1");
