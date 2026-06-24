const {readFile, writeFile} = require('fs');

const util = require('util');
const readFilePromise = util.promisify(readFile);
const writeFilePromise = util.promisify(writeFile);

// const getText = (path) => {

//     return new Promise((resolve, reject) =>{
//         readFile(path, 'utf8', (err, data) => {
//             if(err){
//                 reject(err)
//             }
//             else{
//                 resolve(data)
//             }
//         })
//     })
// }




const start = async () => {
    
    try {
        const first = await readFilePromise('./content/subfolder/first.txt', 'utf8');
        const second = await readFilePromise('./content/subfolder/second.txt', 'utf8');
        console.log(first);
        console.log(second);
        
        await writeFilePromise('./content/writeFile-test.txt', `There you go : ${first}, ${second}`);


    } catch (error) {
        console.log(error);
    }
}

start();
// getText('./content/subfolder/first.txt').then(result => {console.log(result)}).catch(err => {console.log(err)})