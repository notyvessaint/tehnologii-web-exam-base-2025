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
function validatePermission(permission, schema) {
  if (typeof permission !== "object" || permission === null || Array.isArray(permission)) {
    throw new Error("Permission should be an object");
  }

  if (typeof schema !== "object" || schema === null || Array.isArray(schema)) {
    throw new Error("Schema should be an object");
  }

  const errors = [];
  const schemaKeys = Object.keys(schema);

  for (let key of schemaKeys) {
    if (!(key in permission)) {
      errors.push(`Field ${key} is missing`);
    } else {
      const expectedType = schema[key];
      const actualType = typeof permission[key];

      if (actualType !== expectedType) {
        errors.push(`Field ${key} should be ${expectedType} but is ${actualType}`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}