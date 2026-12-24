const name = "Mohit"
const repocount = 50

// console.log(name + repocount + "value")

// console.log(`hello my name is ${name} and my repocount is ${repocount}`);

const gameName = new String('Mohit')
// console.log(gameName[0]);
// console.log(gameName.__proto__);


// console.log(gameName.length);
// console.log(gameName.toUpperCase());

// console.log(gameName.charAt(2));
// console.log(gameName.indexOf('t'))

const newString = gameName.substring(0, 4)
console.log(newString);

const secondstring = gameName.slice(-3, 3)
console.log(secondstring);

const newstringone = "   mohit   "
console.log(newstringone)
console.log(newstringone.trim())

const url = "https//mohit.com//mohit%20Kumar"
console.log(url.replace('%20', '-'))
console.log(url.includes('mohit'))