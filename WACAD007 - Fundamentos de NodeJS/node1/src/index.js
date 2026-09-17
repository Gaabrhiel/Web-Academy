const http = require('http');
const fs = require('fs');
const dotenv = require("dotenv")

const path = process.argv[2] ?? 'files';
dotenv.config({ quiet: true });
const PORT = process.env.PORT ?? 6668;

const server = http.createServer((req, res) => {
    fs.readdir(path, (err, files) => {
        if (err) {
            console.log(err);
            res.writeHead(500, {
                'Content-Type': 'text/plain; charset=utf-8'
            });
            res.end('Erro ao ler o diretório.');
        } else {
            res.writeHead(200, {
                'Content-Type': 'text/html; charset=utf-8'
            });

            files.forEach((f) => res.write(`${f}<br>`));

            res.end();
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}.`);
});