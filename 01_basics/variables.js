const accountId = 5555
let accountEmail = "mk@11.gmail.com"
var accountPass = "4356"
accountcity = "mumbai"

// accountId = 2 / not allowed

accountEmail = "mk123@gmail.co"
accountPass = "1231"
accountcity = "Bangluru"



/* 
prefer not to use var
because of issue in block scope and functional scope
*/

console.table([accountId, accountEmail, accountPass, accountcity])