//nested

let user = {
  name: "abir",
  age: 22,
  address: {
    city: "Dhaka",
    area: "Shahidbagh",
    zipcode: 1217,
  },
};

console.log(user.address.city);
console.log(user["address"]["city"]); //->same

let entry = Object.entries(user);
console.log(entry[2][1].area);
console.log(entry[2][1]);