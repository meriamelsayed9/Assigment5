const sequelize = require("./config/database");
const User = require("./models/user");

async function testValidation() {
  try {
    await sequelize.authenticate();

    console.log("Database connected!");

    await User.create({
      name: "Ahmed",
      email: "ahmed@.com",
      password: "123456",
      role: "user",
    });

    console.log("User created!");
  } catch (error) {
    console.log("\nValidation Error:");
    console.log(error.message);
  } finally {
    await sequelize.close();
  }
}

testValidation();