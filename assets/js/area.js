import {
  clearRowEvents,
  displaycards,
  displayMealDetails,
  showcardinfo,
} from "./main.js";
import { fetchMeals } from "./api.js";

export class Area {
  constructor(rowContainer) {
    this.rowData = rowContainer;
    this.getArea();
  }

  async getArea() {
    const Areas = await fetchMeals(
      `https://www.themealdb.com/api/json/v1/1/list.php?a=list`,
      "meals"
    );

    this.displaycards(Areas);
    this.rowData = clearRowEvents();

    this.rowData.addEventListener("click", (e) => {
      const mealDiv = e.target.closest(".area");
      if (!mealDiv) return;

      const index = mealDiv.dataset.index;
      const areaName = Areas[index].strArea;
      console.log(areaName);
      this.displayAreasMeal(areaName);
    });
  }
  //1-display area card
  displaycards(meals) {
    if (!meals || meals.length === 0) {
      rowData.innerHTML = "<p class='text-white'>No results found</p>";
      return;
    }
    let card = "";
    meals.forEach((meal, i) => {
      card += `   
         <div class=" col-md-3 text-center" >
          <div class="area position-relative  rounded-2 cursor-pointer" data-index="${i}">
            <i class="fa-solid fa-house-laptop fa-4x"></i>
            </div>
            <h3>${meal["strArea"]}</h3>
          </div>
        </div>`;
    });
    this.rowData.innerHTML = card;
  }

  async fetchMealByArea(area) {
    const response = await fetchMeals(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`,
      "meals"
    );
    console.log("response by id" + response);
    return response;
  }
  async fetchMealById(id) {
    const response = await fetchMeals(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
      "meals"
    );
    console.log("response by id" + response);
    return response;
  }

  async displayAreasMeal(areaName) {
    const areasCards = await this.fetchMealByArea(areaName);
    console.log(areasCards);

    this.rowData = clearRowEvents();
    displaycards(areasCards, "strMealThumb", "strMeal"); // Show the category meals

    // Click handler to fetch full meal details
    this.rowData.addEventListener("click", async (e) => {
      const mealDiv = e.target.closest(".meal");
      if (!mealDiv) return;

      const index = mealDiv.dataset.index;
      const meal = areasCards[index]; // Get clicked meal
      const fullMealArray = await this.fetchMealById(meal.idMeal); // Fetch full details
      const fullMeal = fullMealArray[0];
      displayMealDetails(fullMeal);
    });
  }
}
