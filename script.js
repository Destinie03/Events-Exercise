//Get the elements from the DOM that you will work on (box container, new box button, color form, color input).
const boxContainer = document.querySelector("#box-container");
const newBoxButton = document.querySelector("#new-box-button");
const colorForm = document.querySelector("#color-form");
const colorInput = document.querySelector("#color-input");

//Create variables to store the box color and counter for the box ID.
let boxColor = "";
let counter = 1;

//When the form is submitted, get the value from the color input element from Step 2 and set this color to all boxes (to get all boxes, use the class name box).
// Remember to reset the color input element's value and store the color in the box color variable we created in Step 3.
colorForm.addEventListener("submit", function (e) {
  e.preventDefault();
  boxColor = colorInput.value;
  const boxes = document.querySelectorAll(".box");
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].style.backgroundColor = boxColor; //can I get help understanding this logic?
  }

  colorInput.value = "";
});

//Create a function that adds a new box. In this function, set the box ID as content, the class name, and the background color from the box color variable we created in Step 3.
// Besides, set the box ID to a data attribute. You'll need this attribute to set the display text back to ID when the mouse leaves.
// Since we used this counter ID, increment it using the counter variable we created in Step 3 to keep its uniqueness.
function addNewBox() {
  const box = document.createElement("div"); //Add new box
  box.textContent = counter; //Text inside box = the counter number
  box.className = "box"; //adds a class of box
  box.style.backgroundColor = boxColor; //sets color to input color set in boxColor variable
  box.dataset.id = counter; //adds a dataset attribute to id="counter"
  boxContainer.appendChild(box); //adds to the last box
  counter++; //increments
}

//When the new box button is clicked, call the function that we created above that adds a new box.
newBoxButton.addEventListener("click", addNewBox);

//To remove a box, listen to the double-click events in the document. If the event's target's class list contains the value box, remove the element.
document.addEventListener("dblclick", function (e) {
  if (e.target.classList.contains("box")) {
    e.target.remove();
  }
});

//To display a box's page coordinates, listen to the mouse over events in the document. If the event's target's class list contains the value box, display the coordinates.
document.addEventListener("mouseover", function (e) {
  if (e.target.classList.contains("box")) {
    const x = e.pageX;
    const y = e.pageY;
    e.target.textContent = `${x}, ${y}`;
  }
});

//To display a box's ID back when the mouse leaves after displaying the box's page coordinates, listen to the mouse out events in the document.
// If the event's target's class list contains the value box, get the ID from the box's data attributes and display it.
document.addEventListener("mouseout", function (e) {
  if (e.target.classList.contains("box")) {
    const id = e.target.dataset.id;
    e.target.textContent = id;
  }
});

//To create a new box when the N key is pressed, listen to the key-down events in the document. If the key is N (check both upper and lower cases), call the function that adds a new box.
// Remember to ignore the event if it is triggered from the color input element.
document.addEventListener("keydown", function (e) {
  if (e.key === "n" || e.key === "N") {
    addNewBox();
  }
});
