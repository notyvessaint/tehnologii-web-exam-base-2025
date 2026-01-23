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
function mergeObjects(target, source, options = {}) {

    if (typeof target !== "object" || target === null) {
        throw new Error("Target must be an object");
    }

    if (typeof source !== "object" || source === null) {
        throw new Error("Source must be an object");
    }

    const newObject = { ...target };
    const sourceKeys = Object.keys(source);

    for (let key of sourceKeys) {

        if (key in newObject) {
            if (options.overwrite !== false) {
                newObject[key] = source[key];
            }
        } else {
            newObject[key] = source[key];
        }
    }

    return newObject;
}