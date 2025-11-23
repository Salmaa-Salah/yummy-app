import { fetchMeals } from "./api.js";
import { displaycards, showcardinfo } from "./main.js";


export class Search {
  constructor(rowContainer) {
    this.rowData = rowContainer;
  }
  init() {
    this.nameInput = document.querySelector(".name-input");
    this.letterInput = document.querySelector(".letter-input");

    this.addEventListeners();
  }

  addEventListeners() {
    this.nameInput.addEventListener("input", () => this.searchByName());
    this.letterInput.addEventListener("input", () => this.searchByLetter());
  }

  async searchByName() {
    const mealName = this.nameInput.value.trim();
    if (!mealName) return;

    const meals = await fetchMeals(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealName}`,
      "meals"
    );
  displaycards(meals, "strMealThumb", "strMeal");

    showcardinfo(meals);
  }

  async searchByLetter() {
    const letter = this.letterInput.value.trim();
    if (!letter) return;

    const meals = await fetchMeals(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`,
      "meals"
    );
    displaycards(meals, "strMealThumb", "strMeal");
    showcardinfo(meals);
  }
}
