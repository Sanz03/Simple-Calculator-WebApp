const display = document.getElementById('display');
const displayError = document.getElementById('display-error');

function appendToDisplay(key) {
  displayError.value = '';
  display.value += key;
}

function calculate() {
  
  try {
    let result;
    result = eval(display.value);
    if (result === 0 || (result && result !== Infinity)) {
      display.value = result;
    } else {
      if (result !== NaN || result === undefined) {
        result = ''; 
        displayError.value = '#NaN';
      }
    }
    

    setTimeout(() => {
      displayError.value = '';
    },2500)
  } catch(error) {
    setTimeout(() => {
      displayError.value = '';
    },2500)

    displayError.value = '#Syntax Error';
  }
}
function clearDisplay() {
  display.value = '';
  displayError.value = '';
}