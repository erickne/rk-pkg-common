const config = require('./jest.config.cjs');

process.env.LOCALE = 'pt-BR';
process.env.DB_URL = 'mysql://root:12345678@localhost:3306/rk_node_test';
module.exports = config;
