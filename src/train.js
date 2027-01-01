// Q TASK // Buni albatta AI bn hint berib olish orqali eng osonini ishlab ko'rdim
function hasProperty(obj, key) {
  return key in obj;
}

console.log(hasProperty({ name: "BMW", model: "M3" }, "model"));

// P-TASK

// Shunday function yozing,
//  u object qabul qilsin va arrayni object arrayga otkazib arrayni qaytarsin.
// MASALAN: objectToArray({a: 10, b: 20}) return [["a", 10], ["b", 20]].

/** 
  * objectToArray — function ni nomi, obj — bu esa funksiyaga berilgan obyekt, 
 Object.entries(obj) — obyektning property larini [key va value] juftliklariga aylantirdi 
 */

// function objectToArrayEntries(obj) {
//   return Object.entries(obj);
// }

// console.log(objectToArrayEntries({ a: 10, b: 20 }));

/** O-TASK
Shunday function yozing, u har xil valuelardan iborat array qabul qilsin 
va array ichidagi sonlar yigindisini hisoblab chiqqan javobni qaytarsin.

 MASALAN: calculateSumOfNumbers([10, "10", {son: 10}, true, 35]) return 45.
 
 */

// O Task
// function calculateSumOfNumbers(numbers) {
//   const result = numbers.reduce((total, curValue) => {
//     if (typeof curValue === "number") {
//       return total + curValue;
//     }
//     return total;
//   }, 0);
//   return result;
// }
// console.log(calculateSumOfNumbers([10, "10", { son: 10 }, true, 100]));

// N Task  // AI dan biroz hint olib ishladim faqat hint deganda manabunaqa qildim nima deysan deb so'rab ishladim
// function palindromCheck(word) {
//   const reversedWord = word.split("").reverse().join(""); // Stringni teskari qilish uchun quyidagi metodlarini ishlatdim

//   return word === reversedWord;  // return qatoridagi bo‘sh joyga teskari so‘z saqlangan o‘zgaruvchi nomini yozdim
// }

// console.log(palindromCheck("NOMON"));

// M Task
/** 
  function getSquareNumbers(numbers) {
  return numbers.map((num) => ({
    number: num,
    square: num * num,
  }));
}

console.log(getSquareNumbers([1, 4, 7, 9]));
*/
