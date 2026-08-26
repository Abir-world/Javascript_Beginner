//array

let name = ["Abdullah", "Abir", "kabir", "jabir"];
let num = [100, 200, 300, 400];

//console.log(name);
//console.log(name[0], name[3]);
//console.log(name[0], num[7])

name.push("youkee");
name.push("mucci");
//console.log(name);
name.pop();
//console.log(name)
name.unshift("jamal");
name.shift();
name.shift();
console.log(name);

name.splice(0 , 4, "Abdullah");
console.log(name)
