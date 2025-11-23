import { fetchMeals } from "./api.js";
import { Area } from "./area.js";
import { Categories } from "./category.js";
import { ContactUs } from "./contactUs.js";
import { Ingredients } from "./Ingredients.js";
import { Search } from "./search.js";


let openCloseBtn = document.querySelector(".open-close");
let navTab = document.querySelector(".nav-tab");
const items = document.querySelectorAll(".side-nav-menu .links ul li");
let rowData = document.getElementById("rowData");
const searchBtn = document.querySelector(".Search");
const CategoriesBtn = document.querySelector(".Categories");
const areaBtn = document.querySelector(".Area");
const IngredientsBtn = document.querySelector(".Ingredients");
const contactBtn = document.querySelector(".Contact-Us");
const searchContainer = document.getElementById("searchContainer");

async function fetchMeal() {
  const response = await fetch(
    "https://www.themealdb.com/api/json/v1/1/search.php?s="
  );
  const data = await response.json();
  return data.meals;
}

async function loadcards() {
  const meals = await fetchMeal();
  displaycards(meals, "strMealThumb", "strMeal");
  showcardinfo(meals);
}
loadcards();

export function displaycards(meals, strthumb, strname) {
  if (!meals || meals.length === 0) {
    rowData.innerHTML = "<p class='text-white'>No results found</p>";
    return;
  }
  let card = "";
  meals.forEach((meal, i) => {
    card += `   
       <div class=" col-md-3" >
        <div class="meal position-relative overflow-hidden rounded-2 cursor-pointer" data-index="${i}">
          <img class="w-100" src=${meal[strthumb]}>
          <div class="meal-layer position-absolute d-flex align-items-center text-black p-2">
            <h3>${meal[strname]}</h3>
          </div>
        </div>
      </div>`;
  });
  rowData.innerHTML = card;
}

/* 

function showcardinfo(meals) {
  const mealsarr = document.querySelectorAll("#rowData .meal");

  mealsarr.forEach((item, i) => {
    item.addEventListener("click", () => {
      displayMealDetails(meals[i]);
    });
  });
}

 */

export async function showcardinfo(meals) {
  const container = document.getElementById("rowData");
  container.addEventListener("click", async function (e) {
    const mealDiv = e.target.closest(".meal");
    if (!mealDiv) return;

    const index = mealDiv.dataset.index; //------->data-index="${i}"
    const meal = meals[index];
    showLoader();
     // Small delay to allow fade-in animation to appear
    await new Promise(resolve => setTimeout(resolve, 600));
    displayMealDetails(meal);
    // Allow browser to render details before hiding loader
    setTimeout(() => hideLoader(), 400);
  });
}

export async function displayMealDetails(meal) {
  showLoader();
  // Small delay to allow fade-in animation to appear
  await new Promise((resolve) => setTimeout(resolve, 600));

  const container = document.getElementById("rowData");

  container.innerHTML = `
    <div class="col-md-4">
      <img class="w-100 rounded-3" src="${meal.strMealThumb}">
      <h2>${meal.strMeal}</h2>
    </div>

    <div class="col-md-8">
      <h2>Instructions</h2>
      <p>${meal.strInstructions}</p>

      <h3><span class="fw-bolder">Area:</span> ${meal.strArea}</h3>
      <h3><span class="fw-bolder">Category:</span> ${meal.strCategory}</h3>

      <h3>Recipes:</h3>
      <ul class="list-unstyled d-flex g-3 flex-wrap">
        ${generateIngredients(meal)}
      </ul>

      <h3>Tags: ${meal.strTags || " "}</h3>

      <a target="_blank" href="${
        meal.strSource
      }" class="btn btn-success">Source</a>
      <a target="_blank" href="${
        meal.strYoutube
      }" class="btn btn-danger">YouTube</a>
    </div>
  `;

  // Allow browser to render details before hiding loader
  setTimeout(() => hideLoader(), 400);

}
function generateIngredients(meal) {
  let ingredientsHTML = "";

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredientsHTML += `
        <li class="alert alert-info m-2 p-1">
          ${measure} ${ingredient}
        </li>`;
    }
  }

  return ingredientsHTML;
}

export function clearRowEvents() {
  const newRow = rowData.cloneNode(true);
  rowData.parentNode.replaceChild(newRow, rowData);
  rowData = newRow; // <---- IMPORTANT: update global rowData reference
  return rowData;
}

/******************search**************** */

searchBtn.addEventListener("click",async () => {
  animateMenuItemsOut(() => {
    closesidebar();
  });

    showLoader();
    // Small delay to allow fade-in animation to appear
    await new Promise((resolve) => setTimeout(resolve, 700));

  rowData.innerHTML = " ";
  displaysearchinput();
  
  rowData = clearRowEvents();
  const search = new Search(rowData);
  search.init();

  setTimeout(() => hideLoader(), 400);
});
function displaysearchinput() {
  searchContainer.innerHTML = `    <div class="row py-4 ">
      <div class="col-md-6 ">
        <input  class="form-control bg-transparent text-white name-input" type="text"
          placeholder="Search By Name">
      </div>
      <div class="col-md-6">
        <input  maxlength="1" class="form-control bg-transparent text-white letter-input"
          type="text" placeholder="Search By First Letter">
      </div>
    </div>`;
}

/******************Categories********************* */
CategoriesBtn.addEventListener("click",async () => {
  animateMenuItemsOut(() => {
    closesidebar();
  });
 showLoader();
 // Small delay to allow fade-in animation to appear
 await new Promise((resolve) => setTimeout(resolve, 500));
  rowData = clearRowEvents();

  rowData.innerHTML = " ";
  searchContainer.innerHTML = "";
  const category = new Categories(rowData);
  setTimeout(() => hideLoader(), 400);
});

/******************Area********************* */
areaBtn.addEventListener("click",async () => {
  animateMenuItemsOut(() => {
    closesidebar();
  });
   showLoader();
   // Small delay to allow fade-in animation to appear
   await new Promise((resolve) => setTimeout(resolve, 700));
  rowData = clearRowEvents();
  rowData.innerHTML = " ";
  searchContainer.innerHTML = "";
  const area = new Area(rowData);
  setTimeout(() => hideLoader(), 400);
});
/******************ingrdiens********************* */
IngredientsBtn.addEventListener("click", async() => {
  animateMenuItemsOut(() => {
    closesidebar();
  });

 showLoader();
  // Small delay to allow fade-in animation to appear
  await new Promise((resolve) => setTimeout(resolve, 500));

  rowData = clearRowEvents();
  rowData.innerHTML = " ";
  searchContainer.innerHTML = "";
  const ingredients = new Ingredients(rowData);

  setTimeout(() => hideLoader(), 400);
});
// /******************contactus********************* */
contactBtn.addEventListener("click",async () => {
  animateMenuItemsOut(() => {
    closesidebar();
  });

  showLoader();
  // Small delay to allow fade-in animation to appear
  await new Promise((resolve) => setTimeout(resolve, 500));

  setTimeout(() => {
    rowData = clearRowEvents();
    rowData.innerHTML = " ";
    searchContainer.innerHTML = "";
    const contactus = new ContactUs(rowData);

    hideLoader(); 
  }, 300); 

  // rowData = clearRowEvents();
  // rowData.innerHTML = " ";
  // searchContainer.innerHTML = "";
  // const contactus = new ContactUs(rowData);

  // // Allow browser to render details before hiding loader
  // setTimeout(() => hideLoader(), 400);
});
/*----------------sidebar-functions------------------------ */
function opensidebar() {
  navTab.classList.replace("d-none", "d-flex");
  openCloseBtn.classList.replace("fa-bars", "fa-xmark");
}
function closesidebar() {
  navTab.classList.replace("d-flex", "d-none");
  openCloseBtn.classList.replace("fa-xmark", "fa-bars");
}
function animateMenuItemsIn() {
  items.forEach((li, i) => {
    li.style.animationDelay = `${i * 0.15}s`;
    li.classList.remove("animate__backOutDown", "animate__backInUp");
    void li.offsetWidth;
    li.classList.add("animate__backInUp");
  });
}

function animateMenuItemsOut(callback) {
  items.forEach((li, i) => {
    li.classList.remove("animate__backOutDown", "animate__backInUp");
    void li.offsetWidth;
    li.classList.add("animate__backOutDown");

    if (i === items.length - 3) {
      li.addEventListener("animationend", callback, { once: true });
    }
  });
}
/*----------------sidebar-ends------------------------ */

openCloseBtn.addEventListener("click", () => {
  if (navTab.classList.contains("d-none")) {
    animateMenuItemsIn();
    opensidebar();
  } else {
    animateMenuItemsOut(() => {
      closesidebar();
    });
  }
});

/***************************animate*********************** */
window.addEventListener("load", () => {
  hideLoader();
});
// Function to show loader
function hideLoader() {
  document.querySelector(".loader-wrapper").classList.add("hidden");
}

// Function to hide loader
function showLoader() {
  document.querySelector(".loader-wrapper").classList.remove("hidden");
}
