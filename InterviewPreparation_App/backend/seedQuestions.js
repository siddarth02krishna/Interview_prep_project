require("dotenv").config();
const db = require("./config/db");

const difficultyMap = {
  Beginner: "Easy",
  Intermediate: "Medium",
  Advanced: "Hard",
};

const data = {
  courses: [
    {
      courseName: "Data Structures",
      questions: [
        {
          question: "What is an array?",
          answer: "An array is a linear data structure that stores elements in contiguous memory locations.",
          difficulty: "Beginner",
        },
        {
          question: "What is a linked list?",
          answer: "A linked list is a linear data structure where each element points to the next node.",
          difficulty: "Beginner",
        },
        {
          question: "What is a stack?",
          answer: "A stack is a linear data structure that follows the Last In First Out (LIFO) principle.",
          difficulty: "Beginner",
        },
        {
          question: "What is a queue?",
          answer: "A queue is a linear data structure that follows the First In First Out (FIFO) principle.",
          difficulty: "Beginner",
        },
        {
          question: "What is a hash table?",
          answer:
            "A hash table stores key-value pairs using a hash function to compute an index into an array of buckets.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a binary tree?",
          answer: "A binary tree is a hierarchical data structure where each node has at most two children.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a binary search tree (BST)?",
          answer:
            "A BST is a binary tree where left child values are less than the parent, and right child values are greater.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a heap?",
          answer:
            "A heap is a complete binary tree where each parent node is greater (max-heap) or smaller (min-heap) than its children.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a graph?",
          answer: "A graph is a non-linear data structure consisting of vertices connected by edges.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a trie?",
          answer: "A trie is a tree-like data structure used to store strings, where each node represents a character.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the difference between an array and a linked list?",
          answer:
            "Arrays have fixed size and allow O(1) random access; linked lists are dynamic but require O(n) traversal.",
          difficulty: "Beginner",
        },
        {
          question: "What is a doubly linked list?",
          answer: "A doubly linked list has nodes with pointers to both the next and previous nodes.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a circular linked list?",
          answer: "In a circular linked list, the last node points back to the first node.",
          difficulty: "Intermediate",
        },
        {
          question: "What is an AVL tree?",
          answer:
            "An AVL tree is a self-balancing BST where the height difference between left and right subtrees is at most 1.",
          difficulty: "Advanced",
        },
        {
          question: "What is a Red-Black tree?",
          answer:
            "A Red-Black tree is a self-balancing BST where each node is colored red or black to maintain balance.",
          difficulty: "Advanced",
        },
        {
          question: "What is the difference between BFS and DFS?",
          answer:
            "BFS explores level by level using a queue; DFS explores as deep as possible using a stack or recursion.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a priority queue?",
          answer:
            "A priority queue is an abstract data type where each element has a priority and higher-priority elements are served first.",
          difficulty: "Intermediate",
        },
        {
          question: "What is dynamic programming?",
          answer:
            "Dynamic programming solves problems by breaking them into overlapping subproblems and storing results to avoid recomputation.",
          difficulty: "Intermediate",
        },
        {
          question: "What is memoization?",
          answer:
            "Memoization is an optimization technique that stores the results of expensive function calls for reuse.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a deque?",
          answer: "A deque (double-ended queue) allows insertion and deletion from both ends.",
          difficulty: "Intermediate",
        },
      ],
    },
    {
      courseName: "Algorithms",
      questions: [
        {
          question: "What is binary search?",
          answer:
            "Binary search is an efficient searching algorithm that works on sorted arrays by repeatedly halving the search space.",
          difficulty: "Intermediate",
        },
        {
          question: "What is time complexity?",
          answer: "Time complexity measures how the runtime of an algorithm grows relative to the input size.",
          difficulty: "Beginner",
        },
        {
          question: "What is space complexity?",
          answer: "Space complexity measures the amount of memory an algorithm uses relative to the input size.",
          difficulty: "Beginner",
        },
        {
          question: "What is Big O notation?",
          answer:
            "Big O notation describes the upper bound of an algorithm's time or space complexity in the worst case.",
          difficulty: "Beginner",
        },
        {
          question: "What is bubble sort?",
          answer:
            "Bubble sort repeatedly swaps adjacent elements if they are in the wrong order until the list is sorted.",
          difficulty: "Beginner",
        },
        {
          question: "What is merge sort?",
          answer:
            "Merge sort divides the array into halves, sorts each half, and merges them. It has O(n log n) time complexity.",
          difficulty: "Intermediate",
        },
        {
          question: "What is quick sort?",
          answer:
            "Quick sort picks a pivot element and partitions the array so elements less than the pivot come before it and greater after.",
          difficulty: "Intermediate",
        },
        {
          question: "What is insertion sort?",
          answer:
            "Insertion sort builds the sorted array one element at a time by inserting each element into its correct position.",
          difficulty: "Beginner",
        },
        {
          question: "What is selection sort?",
          answer:
            "Selection sort repeatedly finds the minimum element and places it at the beginning of the unsorted portion.",
          difficulty: "Beginner",
        },
        {
          question: "What is a greedy algorithm?",
          answer: "A greedy algorithm makes the locally optimal choice at each step hoping to find the global optimum.",
          difficulty: "Intermediate",
        },
        {
          question: "What is Dijkstra's algorithm?",
          answer:
            "Dijkstra's algorithm finds the shortest path from a source node to all other nodes in a weighted graph.",
          difficulty: "Advanced",
        },
        {
          question: "What is the two-pointer technique?",
          answer:
            "Two pointers use two indices to traverse an array simultaneously, often to find pairs or subarrays efficiently.",
          difficulty: "Intermediate",
        },
        {
          question: "What is sliding window?",
          answer:
            "The sliding window technique maintains a window of elements and slides it to find optimal subarrays or substrings.",
          difficulty: "Intermediate",
        },
        {
          question: "What is divide and conquer?",
          answer:
            "Divide and conquer splits a problem into smaller subproblems, solves them independently, and combines results.",
          difficulty: "Intermediate",
        },
        {
          question: "What is backtracking?",
          answer:
            "Backtracking explores all possibilities by building solutions incrementally and abandoning paths that fail.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the difference between O(n) and O(log n)?",
          answer:
            "O(n) grows linearly with input; O(log n) grows logarithmically, making it much faster for large inputs.",
          difficulty: "Beginner",
        },
        {
          question: "What is topological sort?",
          answer:
            "Topological sort orders nodes in a directed acyclic graph so every edge points from an earlier to a later node.",
          difficulty: "Advanced",
        },
        {
          question: "What is the Knapsack problem?",
          answer:
            "The Knapsack problem asks for the maximum value of items that fit in a bag of limited weight capacity.",
          difficulty: "Advanced",
        },
        {
          question: "What is a hash collision?",
          answer:
            "A hash collision occurs when two different keys produce the same hash value, handled by chaining or open addressing.",
          difficulty: "Intermediate",
        },
        {
          question: "What is amortized analysis?",
          answer:
            "Amortized analysis averages the time per operation over a sequence of operations to give a better overall bound.",
          difficulty: "Advanced",
        },
      ],
    },
    {
      courseName: "System Design",
      questions: [
        {
          question: "What is scalability?",
          answer: "Scalability is the ability of a system to handle increased load by adding resources.",
          difficulty: "Intermediate",
        },
        {
          question: "What is load balancing?",
          answer: "Load balancing distributes incoming network traffic across multiple servers to ensure reliability.",
          difficulty: "Intermediate",
        },
        {
          question: "What is horizontal scaling?",
          answer: "Horizontal scaling adds more machines to a pool of resources, also known as scaling out.",
          difficulty: "Intermediate",
        },
        {
          question: "What is vertical scaling?",
          answer: "Vertical scaling adds more power (CPU, RAM) to an existing server, also known as scaling up.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a CDN?",
          answer:
            "A Content Delivery Network is a geographically distributed system of servers that delivers content to users based on proximity.",
          difficulty: "Intermediate",
        },
        {
          question: "What is caching?",
          answer: "Caching stores copies of data in a fast-access storage layer to reduce latency and database load.",
          difficulty: "Beginner",
        },
        {
          question: "What is a microservices architecture?",
          answer: "Microservices break an application into small, independent services that communicate over APIs.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a monolithic architecture?",
          answer: "A monolithic architecture packages all components of an application into a single deployable unit.",
          difficulty: "Beginner",
        },
        {
          question: "What is an API gateway?",
          answer:
            "An API gateway acts as a single entry point for all client requests, routing them to the appropriate microservice.",
          difficulty: "Intermediate",
        },
        {
          question: "What is consistent hashing?",
          answer:
            "Consistent hashing distributes data across nodes so that adding or removing nodes minimizes data redistribution.",
          difficulty: "Advanced",
        },
        {
          question: "What is CAP theorem?",
          answer:
            "CAP theorem states a distributed system can guarantee only two of: Consistency, Availability, Partition tolerance.",
          difficulty: "Advanced",
        },
        {
          question: "What is a database index?",
          answer:
            "A database index is a data structure that improves the speed of data retrieval at the cost of additional write time.",
          difficulty: "Intermediate",
        },
        {
          question: "What is database sharding?",
          answer:
            "Sharding splits a database into smaller pieces (shards) distributed across multiple servers for scalability.",
          difficulty: "Advanced",
        },
        {
          question: "What is replication in databases?",
          answer:
            "Replication copies data from one database server to one or more others to improve availability and read performance.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a message queue?",
          answer:
            "A message queue enables asynchronous communication between services by storing messages until they are processed.",
          difficulty: "Intermediate",
        },
        {
          question: "What is rate limiting?",
          answer: "Rate limiting controls the number of requests a user can make to an API within a time window.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a reverse proxy?",
          answer:
            "A reverse proxy sits in front of servers and forwards client requests to them, providing load balancing and security.",
          difficulty: "Intermediate",
        },
        {
          question: "What is eventual consistency?",
          answer:
            "Eventual consistency guarantees that a distributed system will become consistent over time, without immediate synchronization.",
          difficulty: "Advanced",
        },
        {
          question: "What is a SQL vs NoSQL database?",
          answer:
            "SQL databases are relational with structured schemas; NoSQL databases are non-relational and handle unstructured data.",
          difficulty: "Beginner",
        },
        {
          question: "What is the difference between REST and GraphQL?",
          answer:
            "REST uses fixed endpoints per resource; GraphQL uses a single endpoint where clients specify exactly what data they need.",
          difficulty: "Intermediate",
        },
      ],
    },
    {
      courseName: "JavaScript",
      questions: [
        {
          question: "What is closure?",
          answer:
            "A closure gives an inner function access to the outer function's scope even after the outer function has returned.",
          difficulty: "Intermediate",
        },
        {
          question: "What is hoisting?",
          answer:
            "Hoisting is JavaScript's behavior of moving variable and function declarations to the top of their scope.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the difference between var, let, and const?",
          answer: "var is function-scoped and hoisted; let and const are block-scoped. const cannot be reassigned.",
          difficulty: "Beginner",
        },
        {
          question: "What is a Promise?",
          answer: "A Promise represents the eventual completion or failure of an asynchronous operation.",
          difficulty: "Intermediate",
        },
        {
          question: "What is async/await?",
          answer:
            "async/await is syntactic sugar over Promises that makes asynchronous code look and behave like synchronous code.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the event loop?",
          answer:
            "The event loop continuously checks the call stack and callback queue, pushing callbacks to the stack when it's empty.",
          difficulty: "Intermediate",
        },
        {
          question: "What is prototypal inheritance?",
          answer:
            "In JavaScript, objects inherit directly from other objects via a prototype chain rather than from classes.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the difference between == and ===?",
          answer: "== compares values with type coercion; === compares values and types strictly without coercion.",
          difficulty: "Beginner",
        },
        {
          question: "What is a higher-order function?",
          answer: "A higher-order function takes a function as an argument or returns a function.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the spread operator?",
          answer: "The spread operator (...) expands an iterable into individual elements.",
          difficulty: "Beginner",
        },
        {
          question: "What is destructuring?",
          answer: "Destructuring extracts values from arrays or properties from objects into distinct variables.",
          difficulty: "Beginner",
        },
        {
          question: "What is a callback function?",
          answer: "A callback is a function passed as an argument to another function, to be executed later.",
          difficulty: "Beginner",
        },
        {
          question: "What is event bubbling?",
          answer:
            "Event bubbling is when an event triggers on the innermost element and propagates up to outer elements.",
          difficulty: "Intermediate",
        },
        {
          question: "What is debounce?",
          answer: "Debounce delays a function call until a specified time has passed since the last invocation.",
          difficulty: "Intermediate",
        },
        {
          question: "What is throttle?",
          answer: "Throttle limits a function to be called at most once in a specified time interval.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the this keyword?",
          answer:
            "this refers to the object that is currently executing the function. Its value depends on how the function is called.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a generator function?",
          answer: "A generator function uses yield to pause execution and return values incrementally.",
          difficulty: "Advanced",
        },
        {
          question: "What is the difference between map, filter, and reduce?",
          answer:
            "map transforms each element; filter selects elements by condition; reduce accumulates elements into a single value.",
          difficulty: "Beginner",
        },
        {
          question: "What is a WeakMap?",
          answer:
            "A WeakMap holds key-value pairs where keys are objects and are weakly referenced, allowing garbage collection.",
          difficulty: "Advanced",
        },
        {
          question: "What is the difference between null and undefined?",
          answer:
            "undefined means a variable is declared but not assigned; null is an explicit assignment meaning no value.",
          difficulty: "Beginner",
        },
      ],
    },
    {
      courseName: "React",
      questions: [
        {
          question: "What is JSX?",
          answer: "JSX is a syntax extension that allows writing HTML-like code inside JavaScript files.",
          difficulty: "Beginner",
        },
        {
          question: "What is useState?",
          answer: "useState is a React Hook that allows functional components to manage local state.",
          difficulty: "Beginner",
        },
        {
          question: "What is useEffect?",
          answer:
            "useEffect runs side effects in functional components after every render or when specified dependencies change.",
          difficulty: "Beginner",
        },
        {
          question: "What is a React component?",
          answer: "A React component is a reusable piece of UI that can accept props and manage state.",
          difficulty: "Beginner",
        },
        {
          question: "What is the virtual DOM?",
          answer:
            "The virtual DOM is an in-memory representation of the real DOM that React uses to batch and optimize updates.",
          difficulty: "Intermediate",
        },
        {
          question: "What is prop drilling?",
          answer:
            "Prop drilling is passing props through multiple layers of components that don't need them to reach a deeply nested child.",
          difficulty: "Intermediate",
        },
        {
          question: "What is Context API?",
          answer: "The Context API allows sharing state globally across the component tree without prop drilling.",
          difficulty: "Intermediate",
        },
        {
          question: "What is useContext?",
          answer: "useContext is a Hook that reads the value from a React context without wrapping in a Consumer.",
          difficulty: "Intermediate",
        },
        {
          question: "What is useMemo?",
          answer: "useMemo memoizes a computed value so it only recalculates when its dependencies change.",
          difficulty: "Intermediate",
        },
        {
          question: "What is useCallback?",
          answer: "useCallback memoizes a function reference so it only changes when its dependencies change.",
          difficulty: "Intermediate",
        },
        {
          question: "What is useRef?",
          answer:
            "useRef returns a mutable ref object whose .current property persists across renders without causing re-renders.",
          difficulty: "Intermediate",
        },
        {
          question: "What is React Router?",
          answer: "React Router is a library for declarative client-side navigation in React applications.",
          difficulty: "Beginner",
        },
        {
          question: "What is the difference between controlled and uncontrolled components?",
          answer: "Controlled components have their state managed by React; uncontrolled components rely on the DOM.",
          difficulty: "Intermediate",
        },
        {
          question: "What is lifting state up?",
          answer:
            "Lifting state up moves shared state to the nearest common ancestor component so siblings can share it.",
          difficulty: "Intermediate",
        },
        {
          question: "What is React.memo?",
          answer: "React.memo is a HOC that prevents a component from re-rendering if its props haven't changed.",
          difficulty: "Intermediate",
        },
        {
          question: "What are React keys?",
          answer:
            "Keys help React identify which list items have changed, are added, or are removed for efficient reconciliation.",
          difficulty: "Beginner",
        },
        {
          question: "What is a custom Hook?",
          answer: "A custom Hook is a function starting with 'use' that encapsulates reusable stateful logic.",
          difficulty: "Intermediate",
        },
        {
          question: "What is lazy loading in React?",
          answer: "Lazy loading defers loading components until they are needed using React.lazy and Suspense.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the reconciliation algorithm?",
          answer:
            "Reconciliation is React's process of comparing the new virtual DOM with the previous one and updating only what changed.",
          difficulty: "Advanced",
        },
        {
          question: "What is Redux?",
          answer: "Redux is a state management library that stores the entire app state in a single immutable store.",
          difficulty: "Intermediate",
        },
      ],
    },
    {
      courseName: "Node.js",
      questions: [
        {
          question: "What is Node.js?",
          answer:
            "Node.js is a runtime environment that executes JavaScript code on the server side using Chrome's V8 engine.",
          difficulty: "Beginner",
        },
        {
          question: "What is Express.js?",
          answer: "Express.js is a minimal and flexible Node.js web framework for building APIs and web applications.",
          difficulty: "Beginner",
        },
        {
          question: "What is the event-driven architecture?",
          answer: "Event-driven architecture uses events to trigger callbacks, enabling non-blocking I/O in Node.js.",
          difficulty: "Intermediate",
        },
        {
          question: "What is middleware in Express?",
          answer:
            "Middleware are functions that execute during the request-response cycle, with access to req, res, and next.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the Node.js event loop?",
          answer:
            "The Node.js event loop processes asynchronous callbacks from the event queue when the call stack is empty.",
          difficulty: "Intermediate",
        },
        {
          question: "What is npm?",
          answer:
            "npm (Node Package Manager) is the default package manager for Node.js used to install and manage dependencies.",
          difficulty: "Beginner",
        },
        {
          question: "What is the difference between require and import?",
          answer: "require is CommonJS (synchronous, runtime); import is ES Module (static, compile-time).",
          difficulty: "Intermediate",
        },
        {
          question: "What is a REST API?",
          answer: "A REST API uses HTTP methods (GET, POST, PUT, DELETE) to perform CRUD operations on resources.",
          difficulty: "Beginner",
        },
        {
          question: "What is JWT?",
          answer:
            "JWT (JSON Web Token) is a compact token format used to securely transmit information between parties as a JSON object.",
          difficulty: "Intermediate",
        },
        {
          question: "What is bcrypt?",
          answer:
            "bcrypt is a password hashing function designed to be slow, making brute-force attacks computationally expensive.",
          difficulty: "Intermediate",
        },
        {
          question: "What is CORS?",
          answer:
            "CORS (Cross-Origin Resource Sharing) allows or restricts web apps from making requests to a different domain.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the difference between synchronous and asynchronous code?",
          answer:
            "Synchronous code blocks execution until completion; asynchronous code runs in the background and uses callbacks/promises.",
          difficulty: "Beginner",
        },
        {
          question: "What is a stream in Node.js?",
          answer:
            "Streams are objects that let you read or write data piece by piece, reducing memory usage for large data.",
          difficulty: "Intermediate",
        },
        {
          question: "What is clustering in Node.js?",
          answer: "Clustering forks multiple Node.js processes to take advantage of multi-core CPUs.",
          difficulty: "Advanced",
        },
        {
          question: "What is the difference between process.nextTick and setImmediate?",
          answer: "process.nextTick runs before I/O events; setImmediate runs after I/O events in the event loop.",
          difficulty: "Advanced",
        },
        {
          question: "What is dotenv?",
          answer: "dotenv loads environment variables from a .env file into process.env for configuration management.",
          difficulty: "Beginner",
        },
        {
          question: "What is rate limiting and why is it important?",
          answer: "Rate limiting restricts API request frequency per user to prevent abuse and ensure fair usage.",
          difficulty: "Intermediate",
        },
        {
          question: "What is database connection pooling?",
          answer:
            "Connection pooling reuses a set of established database connections to reduce the overhead of creating new ones.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the MVC pattern?",
          answer:
            "MVC (Model-View-Controller) separates an application into three components: data, UI, and business logic.",
          difficulty: "Intermediate",
        },
        {
          question: "What is error handling middleware in Express?",
          answer:
            "Error handling middleware has four parameters (err, req, res, next) and is used to catch and respond to errors.",
          difficulty: "Intermediate",
        },
      ],
    },
    {
      courseName: "SQL / Databases",
      questions: [
        {
          question: "What is a primary key?",
          answer: "A primary key uniquely identifies each record in a database table and cannot be null.",
          difficulty: "Beginner",
        },
        {
          question: "What is normalization?",
          answer: "Normalization organizes a database to reduce redundancy and improve data integrity.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a foreign key?",
          answer:
            "A foreign key is a column that creates a link between two tables by referencing the primary key of another table.",
          difficulty: "Beginner",
        },
        {
          question: "What is a JOIN in SQL?",
          answer: "A JOIN combines rows from two or more tables based on a related column.",
          difficulty: "Beginner",
        },
        {
          question: "What is the difference between INNER JOIN and LEFT JOIN?",
          answer:
            "INNER JOIN returns rows with matching values in both tables; LEFT JOIN returns all rows from the left table plus matches.",
          difficulty: "Intermediate",
        },
        {
          question: "What is an index in a database?",
          answer: "An index speeds up data retrieval by creating a separate data structure to quickly locate rows.",
          difficulty: "Intermediate",
        },
        {
          question: "What is ACID in databases?",
          answer:
            "ACID stands for Atomicity, Consistency, Isolation, Durability — properties that guarantee reliable transactions.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a transaction?",
          answer:
            "A transaction is a sequence of operations performed as a single logical unit of work that either fully completes or fully fails.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the difference between DELETE, TRUNCATE, and DROP?",
          answer: "DELETE removes rows with conditions; TRUNCATE removes all rows fast; DROP removes the entire table.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a stored procedure?",
          answer:
            "A stored procedure is a precompiled set of SQL statements stored in the database that can be reused.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a view in SQL?",
          answer: "A view is a virtual table based on a SELECT query that simplifies complex queries.",
          difficulty: "Intermediate",
        },
        {
          question: "What is SQL injection?",
          answer:
            "SQL injection is an attack where malicious SQL is inserted into input fields to manipulate the database.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the GROUP BY clause?",
          answer:
            "GROUP BY groups rows with the same values in specified columns and is used with aggregate functions.",
          difficulty: "Beginner",
        },
        {
          question: "What is the HAVING clause?",
          answer: "HAVING filters groups produced by GROUP BY, similar to WHERE but for aggregated data.",
          difficulty: "Intermediate",
        },
        {
          question: "What is a subquery?",
          answer:
            "A subquery is a query nested inside another query, used to retrieve data that will be used in the main query.",
          difficulty: "Intermediate",
        },
        {
          question: "What is denormalization?",
          answer:
            "Denormalization adds redundancy to a database to improve read performance at the cost of more storage.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the difference between SQL and NoSQL?",
          answer:
            "SQL is relational with a fixed schema; NoSQL is non-relational, schema-flexible, and horizontally scalable.",
          difficulty: "Beginner",
        },
        {
          question: "What is an ER diagram?",
          answer:
            "An Entity-Relationship diagram visually represents entities, their attributes, and relationships in a database.",
          difficulty: "Beginner",
        },
        {
          question: "What is a composite key?",
          answer: "A composite key uses two or more columns together to uniquely identify a row in a table.",
          difficulty: "Intermediate",
        },
        {
          question: "What is optimistic vs pessimistic locking?",
          answer:
            "Optimistic locking checks for conflicts at commit time; pessimistic locking locks records immediately on read.",
          difficulty: "Advanced",
        },
      ],
    },
    {
      courseName: "HR / Behavioral",
      questions: [
        {
          question: "Tell me about yourself.",
          answer:
            "Provide a concise summary of your background, technical skills, and career goals relevant to the role.",
          difficulty: "Beginner",
        },
        {
          question: "Why should we hire you?",
          answer:
            "Highlight your unique strengths, relevant achievements, and how you can contribute to the company's goals.",
          difficulty: "Intermediate",
        },
        {
          question: "What are your strengths?",
          answer: "Choose 2-3 genuine strengths with examples, ideally aligned to the job requirements.",
          difficulty: "Beginner",
        },
        {
          question: "What are your weaknesses?",
          answer:
            "Pick a real weakness that you are actively improving, and explain the steps you're taking to address it.",
          difficulty: "Beginner",
        },
        {
          question: "Where do you see yourself in 5 years?",
          answer:
            "Show ambition aligned with the company's direction while demonstrating a desire to grow and contribute.",
          difficulty: "Beginner",
        },
        {
          question: "Why do you want to work here?",
          answer:
            "Show research about the company — culture, products, mission — and explain how it aligns with your goals.",
          difficulty: "Beginner",
        },
        {
          question: "Tell me about a challenging project you worked on.",
          answer: "Use the STAR method: Situation, Task, Action, Result to structure your answer clearly.",
          difficulty: "Intermediate",
        },
        {
          question: "How do you handle conflicts with teammates?",
          answer:
            "Describe a calm, communication-first approach: understand perspectives, find common ground, and escalate if needed.",
          difficulty: "Intermediate",
        },
        {
          question: "Describe a time you failed and what you learned.",
          answer:
            "Be honest about a real failure, focus on what you learned and how you applied that lesson going forward.",
          difficulty: "Intermediate",
        },
        {
          question: "How do you prioritize tasks under pressure?",
          answer:
            "Explain how you assess urgency vs importance, use tools like to-do lists, and communicate proactively about timelines.",
          difficulty: "Intermediate",
        },
        {
          question: "What motivates you?",
          answer:
            "Be authentic — mention solving challenging problems, learning new technologies, or making a real impact.",
          difficulty: "Beginner",
        },
        {
          question: "How do you handle feedback?",
          answer:
            "Show that you receive feedback positively, ask clarifying questions, and apply it to improve your work.",
          difficulty: "Beginner",
        },
        {
          question: "Describe your teamwork experience.",
          answer:
            "Share a specific example of successful collaboration, your role, and the outcome achieved as a team.",
          difficulty: "Beginner",
        },
        {
          question: "What do you know about Agile methodology?",
          answer: "Agile is an iterative development approach with sprints, daily standups, and continuous feedback.",
          difficulty: "Intermediate",
        },
        {
          question: "How do you stay updated with technology?",
          answer:
            "Mention specific sources: blogs, courses, GitHub, conferences, open-source contributions, or personal projects.",
          difficulty: "Beginner",
        },
        {
          question: "Describe a time you went above and beyond.",
          answer: "Use STAR to describe an instance where you exceeded expectations and explain the impact it had.",
          difficulty: "Intermediate",
        },
        {
          question: "How do you manage tight deadlines?",
          answer:
            "Break tasks into smaller steps, communicate early about risks, and focus on the highest-impact work first.",
          difficulty: "Intermediate",
        },
        {
          question: "What is your biggest professional achievement?",
          answer: "Choose a measurable achievement relevant to the role and explain your direct contribution to it.",
          difficulty: "Intermediate",
        },
        {
          question: "Do you prefer working alone or in a team?",
          answer: "Show flexibility — appreciate both, and give examples of succeeding in both environments.",
          difficulty: "Beginner",
        },
        {
          question: "Do you have any questions for us?",
          answer:
            "Always prepare thoughtful questions about the team culture, tech stack, growth opportunities, or upcoming challenges.",
          difficulty: "Beginner",
        },
      ],
    },
  ],
};

const seed = async () => {
  let total = 0;
  for (const course of data.courses) {
    for (const q of course.questions) {
      const difficulty = difficultyMap[q.difficulty] || "Medium";
      await db.execute("INSERT INTO questions (question, answer, category, difficulty) VALUES (?, ?, ?, ?)", [
        q.question,
        q.answer,
        course.courseName,
        difficulty,
      ]);
      total++;
    }
  }
  console.log(`✅ Seeded ${total} questions across ${data.courses.length} courses.`);
  process.exit(0);
};

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
