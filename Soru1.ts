// Soru 1: Jenerik Dizi Birleştirme

function mergeArrays<T, U>(arr1: T[], arr2: U[]): (T | U)[] {
  return [...arr1, ...arr2];
}

// Test kodları:
const numbers = [1, 2, 3];
const strings = ["a", "b", "c"];
const mixedArray = mergeArrays(numbers, strings);

console.log(mixedArray); 
console.log(typeof mixedArray[0]); 
console.log(typeof mixedArray[3]); 

const numbers2 = [4, 5];
const allNumbers = mergeArrays(numbers, numbers2);
console.log(allNumbers);