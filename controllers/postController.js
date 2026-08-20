const { Post, User, Comment } = require("../models/associations");


const createPost = async (req, res) => {
  try {
    const { title, content, userId } = req.body;

    const post = new Post({
      title,
      content,
      userId,
    });

    await post.save();

    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to create post",
      error: error.message,
    });
  }
};



const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "userId is required",
      });
    }

    const post = await Post.findByPk(postId);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // Check ownership
    if (post.userId !== Number(userId)) {
      return res.status(403).json({
        message: "You are not the owner of this post",
      });
    }

    await post.destroy();

    res.status(200).json({
      message: "Post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete post",
      error: error.message,
    });
  }
};



const getPostsDetails = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: ["id", "title"],

      include: [
        {
          model: User,
          attributes: ["id", "name"],
        },
        {
          model: Comment,
          attributes: ["id", "content"],
        },
      ],
    });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve posts",
      error: error.message,
    });
  }
};



const getPostsCommentCount = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: [
        "id",
        "title",
        [
          require("sequelize").fn(
            "COUNT",
            require("sequelize").col("Comments.id")
          ),
          "commentCount",
        ],
      ],

      include: [
        {
          model: Comment,
          attributes: [],
        },
      ],

      group: ["Post.id"],
    });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve comment counts",
      error: error.message,
    });
  }
};


module.exports = {
  createPost,
  deletePost,
  getPostsDetails,
  getPostsCommentCount,
};