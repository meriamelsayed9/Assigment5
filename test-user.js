const sequelize = require("./config/database");
const User = require("./models/user");

async function testUser() {
  try {
    await sequelize.authenticate();

    const user = await User.create({
      name: "Mai",
      email: "mariam@gmail.com",
      password: "123456",
      role: "user",
    });

    console.log("User created successfully:");
    console.log(user.toJSON());
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await sequelize.close();
  }
}

testUser();