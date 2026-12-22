// M Task
function getSquareNumbers(numbers: number[]) {
  return numbers.map((num) => ({
    number: num,
    square: num * num,
  }));
}

console.log(getSquareNumbers([1, 4, 7, 9]));
