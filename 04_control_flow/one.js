// IF

// const isuserloggedin = true

// if(2 == "2"){
//     console.log("executed"); 
// }

// <  LESS THAN 
// >  GREATER THAN
// <= LESS THAN AND EQUAL TO
// >= GREATER THAN AND EQUAL TO
// == USED FOR IT IS EQUAL TO 
// != IS NOT EQUAL TO 
// === IT CHECKS THE TYPE 
// !== USED FOR CHECKING NEGATIVE SIGN 


// const score = 200

// if (score > 100) {
//     let power = "fly"
//     console.log(`User Power: ${power}`);
    
// }

// console.log(`User Power: ${power}`);


const balance = 1000

// if (balance > 500) console.log("test"), console.log("test2");

const userLoggedIn = true
const debitcard = true
const loggedInfromgoogle = false
const loggedInfromemail = true

if (userLoggedIn && debitcard) {
    console.log("Allow to buy courses");
    
}

if (loggedInfromemail || loggedInfromgoogle) {
    console.log("User logged in");
    
}