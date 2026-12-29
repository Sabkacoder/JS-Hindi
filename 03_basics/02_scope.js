// var c =300
let a = 300
if (true) {
    let a = 10
    const b = 20
    // console.log("Inner: ", a); 
}

// console.log(a);
// console.log(b);
// console.log(c);


function one(){
    const username = "Mohit"

    function two(){
        const website = "Youtube"
        console.log(username);  
    }
    // console.log(website);

    two()
    
}

// one()

if (true){
    const username = "Mohit"
    if(username === "Mohit"){
        const website = " Youtube"
        // console.log(username + website);
    }
    // console.log(website);
    
}

// console.log(username);


console.log(addone(5));

function addone(num){
    return num + 1
}


addtwo()

const addtwo = function(num){
    return num + 2
}