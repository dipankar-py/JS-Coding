/*
    In Node.js, Worker Threads are a way to run JavaScript code in parallel on multiple threads. This is especially useful for CPU-intensive tasks that would otherwise block the single-threaded event loop.

🔧 Why Worker Threads?
Node.js is traditionally single-threaded, using an event-driven, non-blocking I/O model. This works great for I/O-bound tasks (like reading files or handling HTTP requests), but CPU-bound tasks (like image processing, data crunching, or encryption) can block the event loop and degrade performance.

Worker Threads solve this by allowing you to offload heavy computations to separate threads.

🧵 Key Concepts
Main Thread: The default Node.js thread that runs your application.
Worker Thread: A separate thread that can run JavaScript code independently.
Message Passing: Communication between the main thread and worker threads happens via messages (like postMessage and onmessage).
    */

const { Worker, isMainThread, parentPort } = require("worker_threads");

if (isMainThread) {
  // This is the main thread
  const worker = new Worker(__filename); // Spawn a new thread
  worker.on("message", (msg) => console.log("Message from worker:", msg));
  worker.postMessage("Hello Worker");
} else {
  // This is the worker thread
  parentPort.on("message", (msg) => {
    console.log("Message from main:", msg);
    parentPort.postMessage("Hello Main");
  });
}
