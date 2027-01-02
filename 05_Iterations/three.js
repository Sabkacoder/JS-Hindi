// for of loop

// ["", "", ""]
// [{}, {}, {}]

const arr = [1, 2, 3, 4, 5]

for (const num of arr) {
    // console.log(num);
    
}

const greeting = "hello world"

for (const greet of greeting) {
    // console.log(`each char is ${greet}`);
    
}

// MAPS

const map = new Map()
map.set('In', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")

// console.log(map);

for (const [key, value] of map) {
    // console.log(key, ':-', value);
    
}

const myobj = {
    game1: 'NFS',
    game2: 'GTA 6'
}
//  for (const [key, value] of myobj) {
//     console.log(key, ':-', value);
    
//  }

