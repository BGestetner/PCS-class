
// document.querySelector<HTMLDivElement>('#app')!.innerHTML = `

// `


function isALeapYear(year:number) {
  if (year % 4 === 0 && (year % 100 !== 0 || year % 400=== 0)) {
    return true;
  }
  else {
    return false;
  }
  
}

function address(number: number, street: string, city: string, state: string, zip: string) {
  return (
    `${number} ${street}
    ${city}, ${state}
    ${zip}`

  )
}


console.log(isALeapYear(2027));
console.log(isALeapYear(2024));
console.log(isALeapYear(1900));
console.log(isALeapYear(2000));
console.log(address(1980, 'Barclay', 'Montreal', 'QC', '12345'));

interface Person{ first: string, last: string, age: number };

const Donald: Person={
  first:'Donald',
  last: 'Trump',
  age:83
}

function greet(greeter: Person, greeted:Person) {
  console.log(`Hi! I am ${greeter.first} ${greeter.last}. Iam ${greeter.age} years old.What is your name?`);
  console.log(`Name's ${greeted.first}.`)
  console.log(`Well it is a real pleasure to meet you ${greeted.first}`);
}
greet(Donald,Donald);