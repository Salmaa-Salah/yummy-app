import {
  clearRowEvents,
  displaycards,
  displayMealDetails,
  showcardinfo,
} from "./main.js";
import { fetchMeals } from "./api.js";

export class Ingredients {
  constructor(rowContainer) {
    this.rowData = rowContainer;
    this.getIngredients();
  }

  async getIngredients() {
    const Ingredients = await fetchMeals(
      `https://www.themealdb.com/api/json/v1/1/list.php?i=list`,
      "meals"
    );
    console.log(Ingredients);
    this.displaycards(Ingredients);
    this.rowData = clearRowEvents();

    this.rowData.addEventListener("click", (e) => {
      const mealDiv = e.target.closest(".area");
      if (!mealDiv) return;

      const index = mealDiv.dataset.index;
      const ingredientName = Ingredients[index].strIngredient;
      console.log(ingredientName);
      this.displayIngredient(ingredientName);
    });
  }
  //1-display area card
  displaycards(meals) {
    if (!meals || meals.length === 0) {
      rowData.innerHTML = "<p class='text-white'>No results found</p>";
      return;
    }
    let card = "";
    for (let i = 0; i < meals.length; i++) {
      if (i === 21) break;

      const meal = meals[i];
      card += `   
         <div class=" col-md-3 text-center" >
          <div class="area position-relative  rounded-2 cursor-pointer" data-index="${i}">
           <img class="w-100" src=${meal["strThumb"]}>
            </div>
            <h3>${meal["strIngredient"]}</h3>
            <P>${(meal.strDescription || "").slice(0, 100)}...</P>
          </div>
        </div>`;
    }
    this.rowData.innerHTML = card;
  }

  async fetchMealByIngredient(ingredientName) {
    const response = await fetchMeals(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientName}`,
      "meals"
    );
    console.log("response by iINGREDIENT" + response);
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

  async displayIngredient(ingredientName) {
    const ingredientCards = await this.fetchMealByIngredient(ingredientName);
    console.log("ingredientcard"+ingredientCards);

    this.rowData = clearRowEvents();
    displaycards(ingredientCards, "strMealThumb", "strMeal"); // Show the category meals

    // Click handler to fetch full meal details
      this.rowData.addEventListener("click", async (e) => {
        const mealDiv = e.target.closest(".meal");
        if (!mealDiv) return;

        const index = mealDiv.dataset.index;
        const meal = ingredientCards[index]; // Get clicked meal
        console.log(meal)
        const fullMealArray = await this.fetchMealById(meal.idMeal); // Fetch full details
        const fullMeal = fullMealArray[0];
        displayMealDetails(fullMeal);
       });
  }
}
