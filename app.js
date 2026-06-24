const http = require('http');

const sever = http.createServer((req, res) => {

    if(req.url === '/'){
        res.end('Welcome to our Home Page')
    }
    else if(req.url === '/about'){
        res.end(`Here's your about page`)
    }

    else{ res.end(`
        <h1>We Can't Find What You Are Looking For</h1>
        `)
    }
})

sever.listen(5000)