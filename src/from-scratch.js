// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((value, index) => {
    console.log(`Value: ${value}, index: ${index}.`)
  });
};

const makePeopleHappy = (arr) => {
  arr.forEach((person) => person.isHappy = true);
};
const getEvenNumbers = (arr) => {
  return arr.filter((num) => num % 2 === 0)
};

const doubleEveryNumber = (arr) => {
  return arr.map((arr) => arr * 2)
};

const convertToBooleans = (arr) => {
  return arr.map(Boolean)
};

// Create your own Higher Order Functions:
const myForEach = (array, callback) => {
  for (let i = 0; i < array.length; i++) {
    callback(array[i])
  }
};

const myMap = (array, transform) => {
  const newArr = [];
  for (let i = 0; i < array.length; i++) {
    newArr.push(transform(array[i]))
  }
  return newArr;
};

const myFilter = (array, test) => {
  const newArr = [];
  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      newArr.push((array[i]))
    }
  }
  return newArr
};

const myFind = (array, test) => {
  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      return array[i];
    }
  }
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
