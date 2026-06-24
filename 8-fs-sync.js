const { log } = require('console');
const path = require('path');

const {readFileSync, writeFileSync} = require('fs');

const first = readFileSync('./content/subfolder/first.txt', 'utf8')
const second = readFileSync('./content/subfolder/second.txt', 'utf8')


// console.log(first);
// console.log(second);
writeFileSync(
    './content/result-sync.txt', 
    `Here is the result: ${first}, ${second}` , 
    {flag:('a')}
);