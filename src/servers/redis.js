const redis = require('redis');

const client = redis.createClient(6379, '127.0.0.1');

client.on('connect', () => {
    console.log('Redis Connected Successfully!');
});

client.on('error', (err) => {
    console.error('Redis Error:', err);
});

module.exports = { client }