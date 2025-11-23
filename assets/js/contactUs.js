import {
  clearRowEvents,
  displaycards,
  displayMealDetails,
  showcardinfo,
} from "./main.js";
import { fetchMeals } from "./api.js";

export class ContactUs {
  constructor(rowContainer) {
    this.rowData = rowContainer;
    this.displayForm();

    // Regex patterns for validation
    this.nameRegex = /^\w+$/;
    this.emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    this.phoneRegex = /^[0-9]{10,15}$/;
    this.ageRegex = /^(?:1[89]|[2-9]\d)$/; // age 18+
    this.passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*\W).{8,}$/;


    this.setupValidation();
  }
  displayForm() {
    this.rowData.innerHTML = `<div class="contact min-vh-100 d-flex justify-content-center align-items-center">
  <div class="container w-75 text-center">
    <div class="row g-4">
      <div class="col-md-6">
        <input id="nameInput" type="text" class="form-control"
          placeholder="Enter Your Name">
        <div id="nameAlert" class="alert alert-danger w-100 mt-2 d-none">
          Special characters and numbers not allowed
        </div>
      </div>
      <div class="col-md-6">
        <input id="emailInput" type="email" class="form-control "
          placeholder="Enter Your Email">
        <div id="emailAlert" class="alert alert-danger w-100 mt-2 d-none">
          Email not valid *exemple@yyy.zzz
        </div>
      </div>
      <div class="col-md-6">
        <input id="phoneInput" type="text" class="form-control "
          placeholder="Enter Your Phone">
        <div id="phoneAlert" class="alert alert-danger w-100 mt-2 d-none">
          Enter valid Phone Number
        </div>
      </div>
      <div class="col-md-6">
        <input id="ageInput"  type="number" class="form-control "
          placeholder="Enter Your Age">
        <div id="ageAlert" class="alert alert-danger w-100 mt-2 d-none">
          Enter valid age
        </div>
      </div>
      <div class="col-md-6">
        <input id="passwordInput"  type="password" class="form-control "
          placeholder="Enter Your Password">
        <div id="passwordAlert" class="alert alert-danger w-100 mt-2 d-none">
          Enter valid password *Minimum eight characters, at least one letter and one number:*
        </div>
      </div>
      <div class="col-md-6">
        <input id="repasswordInput"  type="password" class="form-control "
          placeholder="Repassword">
        <div id="repasswordAlert" class="alert alert-danger w-100 mt-2 d-none">
          Enter valid repassword
        </div>
      </div>
    </div>
    <button id="submitBtn" disabled class="btn btn-outline-danger px-2 mt-3" type="button">Submit</button>
  </div>
</div>`;
  }
  setupValidation() {
    const self = this;

    const nameInput = document.getElementById("nameInput");
    const emailInput = document.getElementById("emailInput");
    const phoneInput = document.getElementById("phoneInput");
    const ageInput = document.getElementById("ageInput");
    const passwordInput = document.getElementById("passwordInput");
    const repasswordInput = document.getElementById("repasswordInput");
    const submitBtn = document.getElementById("submitBtn");

    const nameAlert = document.getElementById("nameAlert");
    const emailAlert = document.getElementById("emailAlert");
    const phoneAlert = document.getElementById("phoneAlert");
    const ageAlert = document.getElementById("ageAlert");
    const passwordAlert = document.getElementById("passwordAlert");
    const repasswordAlert = document.getElementById("repasswordAlert");

    // Track validity of each field
    let valid = {
      name: false,
      email: false,
      phone: false,
      age: false,
      password: false,
      repassword: false,
    };

    function updateButton() {
      // Enable submit only if ALL fields are valid
      if (
        valid.name &&
        valid.email &&
        valid.phone &&
        valid.age &&
        valid.password &&
        valid.repassword
      ) {
        submitBtn.removeAttribute("disabled");
      } else {
        submitBtn.setAttribute("disabled", "");
      }
    }

    function validateField(regex, inputField, alertElement, key) {
      if (regex.test(inputField.value.trim())) {
        alertElement.classList.add("d-none");
        valid[key] = true;
      } else {
        alertElement.classList.remove("d-none");
        valid[key] = false;
      }
      updateButton();
    }

    nameInput.addEventListener("input", () => {
      validateField(self.nameRegex, nameInput, nameAlert, "name");
    });

    emailInput.addEventListener("input", () => {
      validateField(self.emailRegex, emailInput, emailAlert, "email");
    });

    phoneInput.addEventListener("input", () => {
      validateField(self.phoneRegex, phoneInput, phoneAlert, "phone");
    });

    ageInput.addEventListener("input", () => {
      validateField(self.ageRegex, ageInput, ageAlert, "age");
    });

    passwordInput.addEventListener("input", () => {
      validateField(
        self.passwordRegex,
        passwordInput,
        passwordAlert,
        "password"
      );

      // Re-validate repassword after password changes
      repasswordInput.dispatchEvent(new Event("input"));
    });

    repasswordInput.addEventListener("input", () => {
      if (
        passwordInput.value === repasswordInput.value &&
        passwordInput.value !== ""
      ) {
        repasswordAlert.classList.add("d-none");
        valid.repassword = true;
      } else {
        repasswordAlert.classList.remove("d-none");
        valid.repassword = false;
      }
      updateButton();
    });
  }


}
