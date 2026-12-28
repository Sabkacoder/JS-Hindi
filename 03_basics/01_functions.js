function Saymyname(){
    console.log("m");
    console.log("o");
    console.log("h");
    console.log("i");
    console.log("t");
}
// Saymyname()

// function addtwonumber(number1, number2){

//     console.log(number1 + number2);
// }

function addtwonumber(number1, number2){

    // let result = number1 + number2
    // return result
    return number1 + number2
}

const result = addtwonumber(3, null)
// console.log("Result:", result);


function loginusermessage(username = "sam"){
    if(!username){
        console.log("please enter a username");
        return
    }
    return `${username} just logged in`
}

// console.log(loginusermessage("mohit"))
// console.log(loginusermessage())

function calculatecartprice(val1, val2, ...num1){
    return num1
}

// console.log(calculatecartprice(200, 400, 500, 2000));

const user = {
    username: "mohit",
    prices: 199
}

function handleobject(anyobject){
    console.log(`Username is ${anyobject.username}, price is ${anyobject.price}`);
    
}

// handleobject(user)
handleobject({
    username: "sam",
    price: 198
})

const mynewarray = [200, 600, 100, 400]

function returnsecondvalue(getarray){
    return getarray[1]
}

// console.log(returnsecondvalue(mynewarray));
console.log(returnsecondvalue([200, 600, 100, 400]));