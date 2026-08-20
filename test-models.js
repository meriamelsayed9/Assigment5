const sequelize = require("./config/database");
const { User, Post, Comment } = require("./models/associations");

async function testModels() {
  try {
    await sequelize.authenticate();

    console.log("Database connected!");

    
    const user = await User.create({
      name: "malak",
      email: "malakm@gmail.com",
      password: "23456678",
      role: "user",
    });

    console.log("\nUser created:");
    console.log(user.toJSON());

    
    const post = await Post.create({
      title: "My second Post",
      content: "This is my first post using Sequelize.",
      userId: user.id,
    });

    console.log("\nPost created:");
    console.log(post.toJSON());

    
    const comment = await Comment.create({
      content: "Great post!",
      postId: post.id,
      userId: user.id,
    });

    console.log("\nComment created:");
    console.log(comment.toJSON());

    await post.destroy();

    console.log("\nPost soft deleted successfully!");

    const deletedPost = await Post.findByPk(post.id);

    console.log("\nFind deleted post:");
    console.log(deletedPost);

  } catch (error) {
    console.error("\nError:", error.message);
  } finally {
    await sequelize.close();
  }
}

testModels();