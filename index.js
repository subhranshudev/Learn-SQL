import { faker } from "@faker-js/faker";
// Build connection with MySQL
import mysql from "mysql2";

const connection = await mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "delta_app",
  password: "SubhranshuSQL@2509",
});

// Generate random users using faker
let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};

// Perform operations
let q = "INSERT INTO user (id, name, email, password) VALUES ?";

let data = [];
for (let i = 0; i < 100; i++) {
  data.push(getRandomUser());
}

try {
  connection.query(q, [data], (err, result) => {
    // (err, result, field)
    if (err) throw err;
    console.log(result);
  });
} catch (err) {
  console.log(err);
}

// end connection
connection.end();


