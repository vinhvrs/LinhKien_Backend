require('dotenv').config();
const redis = require('redis');

const client = redis.createClient({
  url: 'redis://' + process.env.REDIS_USERNAME + ':' + process.env.REDIS_PASSWORD + '@' + process.env.REDIS_URL
});

client.connect().then(() => {
  console.log('Redis connected');
}).catch(console.error);

module.exports = client;