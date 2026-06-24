const {readFile, writeFile, write} = require('fs');


readFile('./content/subfolder/first.txt', 'utf8', (err, result) => {
    if(err){
        console.log(err);
        return;
    }
    const first = result;
    console.log(first);

    readFile('./content/subfolder/second.txt', 'utf8', (err, result) => {
        if(err){
            console.log(err);
            return;
        }
        const second = result;
        console.log(second);

        writeFile('./content/result-async.txt', `Here is the result : ${first}, ${second}`,
            (err, result) => {
                if(err){
                    console.log(result);
                    return;
                }
                console.log(result);
            }
        );
    }) 
})