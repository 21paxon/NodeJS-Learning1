// Import the file system module
const fs = require('fs');

// Create a new file and write content
fs.writeFileSync('message.txt', 'Hello! I am learning Node.js.');

// Display confirmation
console.log('File created successfully!');