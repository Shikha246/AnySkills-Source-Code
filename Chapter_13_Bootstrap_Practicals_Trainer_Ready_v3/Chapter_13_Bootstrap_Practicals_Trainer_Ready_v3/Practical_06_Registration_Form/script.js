/*
  MAIN CONCEPT:
  Handle a Bootstrap form using beginner-friendly JavaScript.
*/

/*
  VARIABLES:
  Store references to the HTML elements we need.

  WHY:
  JavaScript needs these references to react to the form.
*/
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

/*
  EVENT HANDLER:
  This function runs when the user submits the form.
*/
form.addEventListener("submit", function (event) {

  /*
    FORM HANDLING:
    Stop the browser from refreshing the page.

    WHY:
    We want to show the result on the same page.
  */
  event.preventDefault();

  /*
    OUTPUT:
    Remove Bootstrap's d-none class.
    The success message becomes visible.
  */
  message.classList.remove("d-none");

  /*
    Reset the fields after submission.
  */
  form.reset();
});

/*
  CONDITIONS:
  No custom if/else is needed because HTML's
  required attributes handle basic empty-field validation.

  LOOPS:
  No loop is needed in this practical.

  API CALLS:
  No API is used. This is a front-end demonstration.

  STATE / DATA:
  No framework state is required because this uses plain JavaScript.
*/
