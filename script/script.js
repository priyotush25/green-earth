loadCategory = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => displayCategory(data.categories));
};

const displayCategory = (category) => {
  let categoryContainer = document.getElementById("category");

  category.forEach((categories) => {
    let button = document.createElement("button");

    button.innerHTML = `
     <button
              class="btn w-auto justify-start bg-transparent border-none hover:text-white hover:bg-[#15803D]"
            >
             ${categories.category_name}
            </button>
    `;

    categoryContainer.appendChild(button);
  });
};

loadCategory();

// all plants section
loadPlants = () => {
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => displayPlants(data.plants));
};

const displayPlants = (category) => {
  let cardContainer = document.getElementById("card-container");

  category.forEach((allPlants) => {
    let div = document.createElement("div");

    div.innerHTML = `
            <div class="p-4 rounded-lg bg-white">
            <img src="${allPlants.image}" alt="" class="rounded-lg w-[320px] h-[187px] bg-cover" />
            <div>
              <h3 class="text-lg font-semibold text-[#1F2937] mt-2">${allPlants.name}</h3>
              <p class="text-sm font-normal text-[#1F2937] mb-3">
              ${allPlants.description}
              </p>
              <div class="flex justify-between items-center mb-4">
                <button class="btn rounded-full bg-[#DCFCE7] text-[#15803D]">
                  Fruit Tree
                </button>
                <p class="text-lg font-bold">৳ ${allPlants.price}</p>
              </div>
            </div>
            <button
              class="btn rounded-full w-full font-bold text-white bg-[#15803D]"
            >
              Add to Cart
            </button>
          </div>
    `;

    cardContainer.appendChild(div);
  });
};

loadPlants();
