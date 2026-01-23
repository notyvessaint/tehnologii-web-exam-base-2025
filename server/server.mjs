import http from 'http'
import app from './app.mjs'
import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT || 8080

const server = http.createServer(app)

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})

// JavaScript
function groupBy(array, property) {
  if (!Array.isArray(array))
    throw new Error('First input should be an array');
  if (typeof property !== 'string')
    throw new Error('Second input should be a string');
  
  return array.reduce((acc, item) => {
    const key = item[property] ?? 'undefined';
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});
}