/*

Node.js

Node.js is open - source, cross platform javascript runtime environment

Javascript Beyond the Browser
Single threaded, Non - blocking Architecture
Powerful Ecosystem for Developers


JavaScript vs Node.js

JavaScript is a scripting language used to create interactive feature on websites while node is a tool to run JS outside browser in server side


All animations, popups, images, content refresh in websites are handled by JS

While web servers, API, data requests are created using Node.js

Features of Node JS

Server - Side JavaScript
Enables JS to run on servers for building web servers, APIs and handling data requests

Event - Driven and Scalable 
Handles multiple connections simultaneously with its non - blocking asynchronous architecture

Why is node.js single threaded ?

It makes architecture simpler to maintain single thread which avoids thread conflicts and deadlocks

Can you explain the working of Node JS ?
￼




Why is Node.js Single Threaded ?

The Single threaded architecture makes node.js super light weight and scalable. 
Because of its event loop mechanism it reduces the overhead of extra thread management.
Also since JS works in a single threaded fashion, it becomes perfect fit for JavaScript.
￼




Steps to Handle Asynchronous Operations:�
Callbacks: Functions passed as arguments and executed after an asynchronous task completes, ensuring non-blocking execution
Promise: Represent the eventual result of an asynchronous task, enabling chaining with .then() and .catch() for continued processing
Async/Await: Simplifies async programming by pausing code execution at await until a promise resolves
Callback Hell:
A situation where deeply nested callbacks make code difficult to read, maintain and debug. Sequential asynchronous tasks relying on previous results lead to a “Pyramid of Doom”. Results in messy, error prone and hard-to-modify code structures
Methods to Avoid Callback Hell:

Promises:
Allows chaining tasks with .then() for linear flow
Handles errors with .catch()

Async/Await
Makes asynchronous code look synchronous
Simplifies flow and improves readability

Control flow libraries:
Tools like async.js manage complex workflows effectively


What are Promises in Node.js?
Promises are used to handle asynchronous operations, providing a cleaner and more readable alternative to nested callbacks.
States of a Promise:
Pending
Fulfilled
Rejected

How it works:
.then() : Handles Success
.catch() : Handles errors
Top 5 Built-in modules commonly used in node.js:
http: Used to create servers for handling client requests. Eg. http.createServer()

fs: Handles file operations like, reading, writing or deleting files eg. fs.writeFileSync()

path: Manages and. Resolves file paths effectively. Eg. path.join()

os: Provides information about the operating system. Eg . os.platform()

express: Simplifies web application development with easy to use features. Eg. app.get(‘/‘)



What is Middleware in Node.js and Why is it used?
Middleware in Node.js is a function used in web applications to process requests and responses . It serves as as bridge between the client and server, enabling tasks like logging, authentication ,error handling and data parsing

What is the purpose of module exports in Node JS?
Purpose:
Modular programming
Code reusability 
Abstraction 
Separation of concerns

module.js

function add(a, b){ return a+b;}
module.exports = {add}

What is Event Driven Programming?
Event Driven programming is a programming paradigm where the flow of the program is determined by events like user actions, system notifications or data availability.
In simple terms, it means writing code that reacts to specific actions or triggers.


What is the role of Events Module and how can you handle events in Node JS?

The events module in Node.js is used to handle events in an asynchronous and event-driven manner. It’s part of Node.js core, so no installation is needed.
The Events Module in Node JS is essential for creating event driven programming. It allows objects to trigger events and manage those events asynchronously, ensuring that Node JS operates in a non-blocking efficient way.

📝 Explanation:
• EventEmitter is a class in the events module.
• myEmitter.on(event, listener) registers a listener for an event.
• myEmitter.emit(event, [arg1], [arg2], [...]) triggers the event and sends arguments to the listener.


********************

const EventEmitter = require('events');
const emitter = new EventEmitter();
emitter.on('start', () => {
console.log('Started...');
});
emitter.on('data', (data) => {
console.log(`Received data: ${data}`);
});

emitter.on('end', () => {
console.log('Finished.');
});

emitter.emit('start');
emitter.emit('data', 'Node.js is awesome!');
emitter.emit('end');




==============================
Handling events in Node.js:
Creating an event emitter: Enables custom objects to emit events and register listeners
Emitting events: Triggers a specific event using the .emit() method
Creating an event emitter: Triggers a specific eventusing the .emit() method
Listening to Events: Attaches listeners using .on() for repeatd triggers or.once() for single occurrence.


What is the role of Buffer Class in Node JS?
Binary Data Handling
Stream Integration
coding Support
Fixed size allocation


Why is the difference between SetImmediate() and SetTimeout()?
SetImmediate()

The setImmediate() function in Node.js is used to schedule the execution of a callback function after the current event loop cycle completes.

function setImmediateTest() {
console.log('Start');

setImmediate(() => {
console.log('Inside setImmediate');
});

console.log('End');
}

o/p:
Start
End
Inside setImmediate
Executes immediately after the current loop iteration
Has higher priority than other I/O events and timers
Useful for executing code immediately after the current I/O operation or in the same event loop iteration
Executes after I/O callbacks but before any timers 

SetTimeout():
Executes after a specific delay(in ms)
Has a lower priority compared to setImmediate()
Useful for delaying the execution of code for a specific duration
Executes after all I/O callbacks and some timers

setTimeout():

console.log('Start');

setTimeout(() => {
console.log('Executed after 2 seconds');
}, 2000);

console.log('End');

o/p:

Start
End
Executed after 2 seconds


Explanation:
• setTimeout(callback, delay) schedules the callback function to run once after the specified delay in milliseconds.
• In this case, the message is printed 2 seconds after setTimeout is called.


Explain the Node JS Web Application Architecture 

Client: Sends requests to the server through a browser or client tool
Server: Processes client requests and sends back results, bridging the front end database 
Event Queue: Stores incoming requests in sequence for event loop to process 
Event Loop: Manages non blocking requests and delegates blocking tasks to the thread pool
Thread Pool: Processes blocking tasks separately, ensuring the event loop remains free
External Resources: Includes databases and external systems needed for specific tasks




What are the types of software streams Available in Node JS?
Readable Stream: Used for reading data sequentially, with fs.createReadStream()
Writable Stream: Used for writing data, such as writing files with fs.createWriteStream()

Duplex Stream: Can read and write data simultaneously eg. net.Socket for TCP connections

Transform Stream: Modifies data while reading or writing, like compressing files


What is the purpose of createServer() Method of HTTP module?
The createServer() method creates web server to handle client requests.

const http = require('http');

// Create the server
const server = http.createServer((req, res) => {
// Set response header
res.writeHead(200, { 'Content-Type': 'text/plain' });

// Send response body
res.end('Hello, world!\n');
});

// Start the server on port 3000
server.listen(3000, () => {
console.log('Server is running at http://localhost:3000');
});
How it works:
Request Handling: Listens for incoming requests from clients(e.g. browsers)
Processing requests: Processes the request to determine what datato serve
Sending response: Respond to content like web pages, images or other data


(CJS) and ECMAScript modules (ESM) are both ways to import and export code in JavaScript. The choice between the two depends on the needs of the project. 

Differences
Loading: CJS loads modules synchronously, while ESM loads them asynchronously. 
Imports: CJS supports dynamic imports, while ESM supports static imports. 
Browser compatibility: ESM is more suitable for modern browsers, while CJS is more common for server-side environments. 
Syntax: ESM uses import and export statements, while CJS uses require() and module.exports. 
Default exports: CJS doesn't allow exporting both a default and other values in the same file, while ESM does. 

Use cases
CJS: Good for back-end environments 
ESM: Good for modern web browsers, starting new projects, and taking advantage of faster startup times 
Node.js support
Node.js supports both CJS and ESM modules. 
To use ESM in Node.js, you can add type": "module" to the package.json file. 
You can also use third-party tools like Babel to transpile ESM modules into CJS modules. 
*/
