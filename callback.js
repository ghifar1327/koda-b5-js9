const numbers = [1, 2, 3, 4, 5];
function prossesArray(arr, prosesor) {
  newArr = [];
  for (let i = 0; i < arr.length; i++) {
    newArr = [...newArr, prosesor(arr[i])];
  }
  return newArr;
}
function showNumber(num) {
  return `number: ${num}`;
}
function makeDollar(num) {
  return`$${num}`
}
function addFive(num) {
  return num + 5
}

console.log(prossesArray(numbers, showNumber));
console.log(prossesArray(numbers, makeDollar));
console.log(prossesArray(numbers, addFive));
// showNumber(numbers);
