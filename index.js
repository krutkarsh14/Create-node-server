const http = require('http');
const fs = require('fs');
const { url } = require('inspector');

const Myserver = http.createServer((req, res) => {
        const log = `${Date.now()} ${req.url}: New Request Received \n`
        fs.appendFile("log.txt", log, (err, data) => {
                switch (req.url) {
                        case '/': res.end("Hello this is Home page")
                                break;
                        case '/about': res.end("Hey i am anup");
                                break;
                        case '/contact': res.end("656885555")
                                break
                        default: res.end("404 Not found")



                }

        })


})

Myserver.listen(5000, () => {
        console.log('my server is running...');

})