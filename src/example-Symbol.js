const users =[
  {id:1, name: "John"},
  {id:2, name: "Alice"},
  {id:3, name: "Jack"},
];

console.log(users);

// users[2].processed = true;
//
// console.log(users);

const value = Symbol();
console.log (value);

const processed = Symbol('processed');


users[0][processed] = true;
users[2][processed] = true;

console.log(users);

const unprocessedUsers = users.filter(u => !u[processed]);
console.log(unprocessedUsers);