//object

let user = {
    name: "Abir", //key: value -> entry
    age: 23,
    adress: "Dhaka"
};
console.log(user);

//dot notation
console.log(user.name) //-> user object e name key er value  call

//bracket notation -> for dynamic use
console.log(user["name"]); // user[`${}`]


delete user.adress;
console.log(user);
user.adress = {
    city:"Noalhali", 
    area:"pouroshoba"
};
//console.log(user)

console.log(user.keys); //->undefined
console.log(user.entries);//-> undefoned
//console.log(user.entries());// ->error
console.log(Object.entries(user));
console.log(Object.keys(user));
console.log(Object.values(user));