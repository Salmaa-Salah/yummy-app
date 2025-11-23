import {
  clearRowEvents,
  displaycards,
  displayMealDetails,
  showcardinfo,
} from "./main.js";
import { fetchMeals } from "./api.js";

// const search = new Search(rowData);
export class Categories {
  constructor(rowContainer) {
    this.rowData = rowContainer;
    this.getCategories();
  }
  async getCategories() {
    const Categories = await fetchMeals(
      `https://www.themealdb.com/api/json/v1/1/categories.php`,
      "categories"
    );
    this.rowData = clearRowEvents();
    displaycards(Categories, "strCategoryThumb", "strCategory");

    this.rowData.addEventListener("click", (e) => {
      const mealDiv = e.target.closest(".meal");
      if (!mealDiv) return;

      const index = mealDiv.dataset.index;
      const category = Categories[index].strCategory;
      console.log(category);
      this.displayCategoryList(category);
    });
  }

  async fetchMealById(id) {
    const response = await fetchMeals(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
      "meals"
    );
    console.log("response by id" + response);
    return response;
  }

  async displayCategoryList(category) {
    const meals = await fetchMeals(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`,
      "meals"
    );
    console.log("Fetched meals for category:", category, meals);

    this.rowData = clearRowEvents();
    displaycards(meals, "strMealThumb", "strMeal"); // Show the category meals

    // Click handler to fetch full meal details
    this.rowData.addEventListener("click", async (e) => {
      const mealDiv = e.target.closest(".meal");
      if (!mealDiv) return;

      const index = mealDiv.dataset.index;
      const meal = meals[index]; // Get clicked meal
      const fullMealArray = await this.fetchMealById(meal.idMeal); // Fetch full details
      const fullMeal = fullMealArray[0];
      displayMealDetails(fullMeal);
    });
  }
}
