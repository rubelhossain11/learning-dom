document.getElementById("add-money-btn").addEventListener("click", function () {
  //    add money option and pin
  const addMoneyAmout = inputFiledValue("input-amount");
  const pin = inputFiledValue("add-input-pass");

  // current balace
  const currentPriviousbalace = textFieldValue("current-balance");
  //   varify
  if (pin === 1234) {
    const newbalance = currentPriviousbalace + addMoneyAmout;
    document.getElementById("current-balance").innerText = newbalance;
  } else {
    alert("wrong pin number");
  }
});
