// singleton
// object.create

// object literals

const mysym = Symbol("key1")


const jsuser = {
    name : "Mohit",
    "full name": "mohit kumar",
    [mysym] : "mykey1",
    age : 20,
    city : "Ludhiana",
    email : "mohit@gmail.com",
    isLoggedIn : false,
    lastloginDays : ["Monday", "saturday"]
}

// console.log(jsuser.email);
// console.log(jsuser["email"]);
// console.log(jsuser["full name"]);
// console.log(jsuser[mysym]);

jsuser.email = "mohit@goggle.com"
// Object.freeze(jsuser)
jsuser.email = "mohit@chatgpt.com"
// console.log(jsuser);

jsuser.greeting = function(){
    console.log("Hello jsuser");
}
jsuser.greetingtwo = function(){
    console.log(`Hello jsuser, ${this.name}`);
}
console.log(jsuser.greeting());
console.log(jsuser.greetingtwo());

