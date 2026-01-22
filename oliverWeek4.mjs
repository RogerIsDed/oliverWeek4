// Task: Example (demonstrating how to complete a task)
// Create a function that returns the circumference of a circle given the radius
function calculateCircumference(radius) {
  return 2 * Math.PI * radius;
}
// Task 1
// Create a list (array) "people" and populate it with the names from
//github.com/MM-203/misc/blob/main/text/names.txt

const people = [
  "John Smith",
  "Emily Johnson",
  "Michael Brown",
  "Sarah Davis",
  "David Wilson",
  "Laura Martinez",
  "James Anderson",
  "Olivia Taylor",
  "Daniel Thomas",
  "Sophia Moore",
];

console.log(people);
// Task 2
// Output all the names in the list people

for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
}

// Task 3
// Output only the longest name in the list people


let longestName = people[0];

for (let i = 1; i < people.length; i++) {
  if (people[i].length > longestName.length) {
    longestName = people[i];
  }
}

console.log("The Longest name is:", longestName);

// Task 4
// Output all the names in alphabetical order.

const sortedPeople = [...people].sort();

console.log("The names in alphabetical order is:");
sortedPeople.forEach((name) => console.log(name));

// Task 5
// Output all the names in order from longest to shortest last name.
// NB! last name (not full name)


const sortedByLastNameLength = [...people].sort((a, b) => {
  const lastNameA = a.split(" ")[1];
  const lastNameB = b.split(" ")[1];

  return lastNameB.length - lastNameA.length;
});

console.log("Sorted by last name length (longest to shortest):");
sortedByLastNameLength.forEach((name) => console.log(name));

// Task 6
// Fix the following code

function f(ps) {
  const o = [];

  for (let i = 0; i < ps.length; i++) {
    const parts = ps[i].split(" ");
    o.push({
      firstName: parts[0],
      lastName: parts[1]
    });
  }

  return o;
}

const peopleObjects = f(people);
console.log("People as objects:");
console.log(peopleObjects);
