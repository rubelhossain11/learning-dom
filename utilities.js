// input find value common function using
function inputFiledValue(id) {
  const inputValue = document.getElementById(id).value;
  const inputNumber = parseFloat(inputValue);
  return inputNumber;
}

// text Field value
function textFieldValue(id) {
  const textValue = document.getElementById(id).innerText;
  const textValueNumber = parseFloat(textValue);
  return textValueNumber;
}

// show a section
function showSectionById(id) {
  // hide all the section
  document.getElementById("add-section").classList.add("hidden");
  document.getElementById("cashout-section").classList.add("hidden");
  document.getElementById("transection-section").classList.add("hidden");
  // show the section with the provide id as parameter
  document.getElementById(id).classList.remove("hidden");
 
}
