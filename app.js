/*
const numbers = [1, 2, 3, 4, 5, 6];
console.log(numbers);
console.dir(numbers);
*/

/*
const newArray1 = new Array(1, 2, 3, 4, 5, 6);
console.log(newArray1);

const newArray2 = Array(1, 2, 3, 4, 5, 6);
console.log(newArray2);

const newArray3 = Array(10);
console.log(newArray3);

const newArray4 = Array.of(1, 2, 3, 4, 5, 6);
console.log(newArray4);
*/

/*
const moreNumbers = Array.from('Hello');
console.log(moreNumbers);

const listItems = document.querySelectorAll('li');
console.log(listItems);

arrayListItems = Array.from(listItems);
console.log(arrayListItems);
*/

/*
const personalData = [30, 'Max', { moreDetails: [] }];
const analyticsData = [
  [1, 2, 3, 1, 3.2],
  [30, 'Max', { moreDetails: [1, 2, 3, 4] }],
  ['hello', 'Hi'],
];
console.log(analyticsData);

for (const data of analyticsData) {
  for (const dataInside of data) {
    console.log(dataInside);
    }
    }
    console.log(analyticsData[1][2].moreDetails[3]); //4

*/

/*
const hobbies = ['Sports', 'Cooking'];

hobbies.push('Reading');
hobbies.unshift('Coding');
console.log(hobbies);

const poppedValue = hobbies.pop('Coding');
console.log(hobbies);
console.log(poppedValue);

const shiftedValue = hobbies.shift();
console.log(hobbies);
console.log(shiftedValue);

hobbies[1] = 'Coding';
console.log(hobbies);

hobbies.splice(0, 1, 'Music', 'Swimming', 'Watching TV');
console.log(hobbies);

hobbies.splice(0, 1);
console.log(hobbies);

console.log('-------------hobbies.splice(-1, 1);-------------');
hobbies.splice(-1, 1);
console.log(hobbies);

const removedElements = hobbies.splice(0, hobbies.length);
console.log(hobbies);
console.log(removedElements);
*/

/*
const testResults = [1, 2, 3, 4.5, 6, -1, -2, -3, -10]; //[0-8]
const storedResultsRef = testResults;
const storedResults = testResults.slice();
const storedResultsSliced = testResults.slice(0, 2);
const storedResultsSlicedInversed = testResults.slice(-3, -1);
const storedResultsSlicedUpToEnd = testResults.slice(2);

testResults.push(20);
console.log(testResults, storedResultsRef);
console.log(testResults, storedResults);
console.log(testResults, storedResultsSliced);
console.log(testResults, storedResultsSlicedInversed);
console.log(testResults, storedResultsSlicedUpToEnd);
*/

/*
const testResults = [1, 2, 3, 4.5, 6, -1, -2, -3, -10]; //[0-8]
const storedResults = testResults.concat([0, 0, 0]);
testResults.push(20);
console.log(testResults, storedResults);
*/

/*
const testResults = [1, 2, 3, 4.5, 6, -1, -2, -3, -10]; //[0-8]
const storedResults = testResults.concat([0, 0, 0]);
testResults.push(20);
console.log(testResults, storedResults);

console.log(testResults.indexOf(4.5));
console.log(testResults.lastIndexOf(4.5));

const personData = [{ name: 'Luffy' }, { name: 'Zoro' }];
console.log(testResults.indexOf({ name: 'Zoro' })); // new object -> new reference

console.log(personData);
const namePerson = personData.find((person, index, persons) => {
  return person.name === 'Luffy';
});

namePerson.name = 'Sanji';
console.log(namePerson);
console.log(personData);

const luffyIndex = personData.findIndex((person, index, persons) => {
  return person.name === 'Zoro';
});
console.log(luffyIndex);
*/

/*
const testResults = [1, 2, 3, 4.5, 6, -1, -2, -3, -10]; //[0-8]
const storedResults = testResults.concat([0, 0, 0]);
testResults.push(20);
console.log(testResults, storedResults);

console.log(testResults.includes(3)); // return true or false

console.log(testResults.indexOf(4.5));
console.log(testResults.lastIndexOf(4.5));

const personData = [{ name: 'Luffy' }, { name: 'Zoro' }];
console.log(testResults.indexOf({ name: 'Zoro' })); // new object -> new reference

console.log(personData);
const namePerson = personData.find((person, index, persons) => {
  return person.name === 'Luffy';
});

namePerson.name = 'Sanji';
console.log(namePerson);
console.log(personData);

const luffyIndex = personData.findIndex((person, index, persons) => {
  return person.name === 'Zoro';
});
console.log(luffyIndex);
*/

/*
const prices = [1.23, 3.25, 5, 4, 7, 9.2, 1.8];
const tax = 0.19;
const taxAdjustedPrices = [];

for (const price of prices) {
  taxAdjustedPrices.push(price * (1 + tax));
}
console.log(prices);
console.log(taxAdjustedPrices);
*/

/*
const prices = [1.23, 3.25, 5, 4, 7, 9.2, 1.8];
const tax = 0.19;

const taxAdjustedPrices = prices.map((price, idx, prices) => {
  const priceObj = { index: idx, taxAdjPrice: price * (1 + tax) };
  return priceObj;
});

console.log(prices);
console.log(taxAdjustedPrices);

const sortedPrices = prices.sort((a, b) => {
  if (a > b) {
    return 1;
  } else if (a === b) {
    return 0;
  } else {
    return -1;
  }
});
console.log(sortedPrices);

// const filteredArray = prices.filter((price, index, prices) => {
//   return price > 5;
// });

//const filteredArray = prices.filter((price) => price > 5);  // Shorter with
const filteredArray = prices.filter((p) => p > 5); // even shorter bu not verbose

console.log(filteredArray);
*/

/*
const prices = [1.23, 3.25, 5, 4, 7, 9.2, 1.8];
const tax = 0.19;

const taxAdjustedPrices = prices.map((price, idx, prices) => {
  const priceObj = { index: idx, taxAdjPrice: price * (1 + tax) };
  return priceObj;
});

console.log(prices);
console.log(taxAdjustedPrices);

const sortedPrices = prices.sort((a, b) => {
  if (a > b) {
    return 1;
  } else if (a === b) {
    return 0;
  } else {
    return -1;
  }
});
console.log(sortedPrices);
const filteredArray = prices.filter((p) => p > 5); // even shorter bu not verbose

console.log(filteredArray);

// let sum = 0;
// prices.forEach((price) => {
//   sum += price;
// });
// console.log(sum);

// const sum = prices.reduce((prevValue, currValue, index, prices) => {
//   return prevValue + currValue;
// }, 0);

const sum = prices.reduce((prevValue, currValue) => prevValue + currValue, 0); // shorter
console.log(sum);
*/

/*
const data = 'new york;10.22;2020';
const transformedData = data.split(';');
transformedData[1] = +transformedData[1]; //the + is like parseInt()
console.log(transformedData);

const nameFragments = ['Monkey', 'D', 'Luffy'];
const userName = nameFragments.join(' ');
console.log(userName);
*/

/*
const data = 'new york;10.22;2020';
const transformedData = data.split(';');
transformedData[1] = +transformedData[1]; //the + is like parseInt()
console.log(transformedData);

const nameFragments = ['Monkey', 'D', 'Luffy'];
const copiedNameFragments = [...nameFragments];

nameFragments.push('pirate');
copiedNameFragments.push('marine');

console.log(nameFragments);
console.log(copiedNameFragments);

const prices = [1.23, 3.25, 5, 4, 7, -9.2, 1.8];
console.log(Math.min(...prices));

const persons = [
  { nameUser: 'Luffy', age: 30 },
  { nameUser: 'Zoro', age: 35 },
  { nameUser: 'Sanji', age: 36 },
];
const copiedPersons = [...persons];

persons.push({ nameUser: 'Nami', age: 26 });
persons[0].age = 40;

console.log(persons, copiedPersons);
*/

/*
const persons = [
  { nameUser: 'Luffy', age: 30 },
  { nameUser: 'Zoro', age: 35 },
  { nameUser: 'Sanji', age: 36 },
];
const copiedPersons = persons.map((person) => ({ nameUser: person.nameUser, age: person.age }));

persons.push({ nameUser: 'Nami', age: 26 });
persons[0].age = 40;

console.log(persons, copiedPersons);
*/

/*
const nameFragments = ['Luffy', 'Monkey D', 30, 'pirate'];
const copiedNameFragments = [...nameFragments];
// const firstName = nameFragments[0];
// const lastName = nameFragments[1];

const [firstName, lastName, ...otherInformations] = nameFragments;
console.log(lastName, firstName, otherInformations);
*/
