// built in modules of node js

const os = require('os');

//info about current user

const user = os.userInfo();

console.log(user);

//system uptime 
console.log(`system uptime is ${os.uptime()} seconds`)


// const names = require('./4-names')
// const sayHi = require('./5-utils')
// const data = require('./6-alternative-flavour')

// console.log(data);

// console.log(names);


// sayHi(names.Harshit);
// sayHi(names.Aditya);