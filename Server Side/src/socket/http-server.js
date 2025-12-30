const {createServer} = require('node:http');

const createHTTPServer = (app) => {
    return createServer(app);
};
module.exports = {createHTTPServer};

