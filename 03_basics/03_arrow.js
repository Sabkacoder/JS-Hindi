const user = {
    username: "mohit",
    price: 999,

    welcomemessage: function(){
        console.log(`${this.username} , welcome to the website`);
    }

}

// user.welcomemessage()
// user.username = "sam"
// user.welcomemessage()

// console.log(this);

// function one(){
//     let username = "Mohit"
//     console.log(this.username);
    
// }

// one()

// const chai = function (){
//     let username = "Mohit"
//     console.log(this.username);
// }

const chai = () => {
    let username = "Mohit"
    console.log(this.username);
}

// chai()

// const addtwo = (num1, num2) => {
//     return num1 + num2
// }

// const addtwo = (num1, num2) => num1 + num2

// const addtwo = (num1, num2) => ( num1 + num2 )

const addtwo = (num1, num2) => ({username: "Mohit"})


console.log(addtwo(3, 4));


