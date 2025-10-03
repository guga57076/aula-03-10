const { Person } = require("./person");

require("./modules/path")

const person = new Person("Gustavo");
console.log(person.sayMyname());