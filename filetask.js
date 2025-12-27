const fs = require('fs');

// 1. Create a file named welcome.txt
fs.writeFileSync('welcome.txt', 'Hello Node');

// 2. Read data from hello.txt (assuming hello.txt exists)
fs.readFile('hello.txt', 'utf8', (err, data) => {
    if (err) {
        console.log('Error reading file:', err);
    } else {
        console.log('Data from hello.txt:', data);
    }
});
