/*
const ids = new Set([1, 2, 3, 4, 5, 6]);
console.log(ids.has(2)); //true

ids.add(2);
console.log(ids.has(6)); //true
ids.delete(6);
console.log(ids.has(6)); //true

console.log(ids); //true

for (const entry of ids.entries()) {
  console.log(entry);
}

for (const value of ids.values()) {
  console.log(value);
  }
 
*/

/*
const person1 = { userName: 'Max' };
const person2 = { userName: 'Manuel' };

const personData = new Map([[person1, [{ date: 'yesterday', price: 10 }]]]);

console.log(personData);
console.log(personData.get(person1));

personData.set(person2, [{ date: '1988', price: 50 }]);
console.log(personData);

personData.set({ userName: 'Luffy' }, [{ date: '1999', price: 350 }]);
console.log(personData);

console.log('------------------------------------');
for (const entry of personData.entries()) {
  console.log(entry);
}

console.log('------------------------------------');
//Array Destructuring
for (const [key, value] of personData.entries()) {
  console.log(key, value);
}

console.log('------------------------------------');
for (const key of personData.keys()) {
  console.log(key);
  console.log(personData.get(key));
}

console.log('------------------------------------');
for (const value of personData.values()) {
  console.log(value);
}
console.log('------------------------------------');
console.log(personData.size);
*/

/*
let person = { name: 'Max' };
const persons = new WeakSet();
persons.add(person);

person = null;
console.log(persons);
*/

let person = { name: 'Max' };
const persons = new WeakSet();
// persons.add(person);

// person = null;
// console.log(persons);

const personData = new WeakMap([[{ name: 'Luffy' }, 'pirate']]);
personData.set(person, 'developer');
console.log(personData);

person = null;
console.log(personData);
