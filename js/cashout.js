document
  .getElementById("cashout-money-btn")
  .addEventListener("click", function () {
    // cashout amount
    const cashOutAmount = inputFiledValue("input-cashout-amount");
    // pina
    const pin = inputFiledValue("cashout-input-pass");
    // current balace
    const currentbalacePrivious = textFieldValue("current-balance-cash");
    // varify
    if (pin === 1234) {
      const currentbalace = currentbalacePrivious - cashOutAmount;
      document.getElementById("current-balance-cash").innerText = currentbalace;
      console.log(currentbalace);
      
    } else {
      alert("wrong password");
    }
  });
