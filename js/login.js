document.getElementById("login-button").addEventListener("click", function () {
  const number = inputFiledValue("input-number");
  const pin = inputFiledValue("input-password");
  //   validation

  if (number === 1111 && pin === 1234) {
    window.location.href = "home.html";
  } else {
    alert("wrong number or password");
  }
});
