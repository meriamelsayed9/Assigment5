const { Comment, User, Post } = require("../models/associations");
const { Op } = require("sequelize");
// 1. POST /comments
const createBulkComments = async (req, res) => {
  try {
    const { comments } = req.body;

    await Comment.bulkCreate(comments);

    res.status(201).json({
      message: "comments created.",
    });
  } catch (error) {
    res.status(400).json({
      message: "Validation error",
      error: error.message,
    });
  }
};



const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    const comment = await Comment.findByPk(commentId);

    if (!comment) {
      return res.status(404).json({
        message: "comment not found.",
      });
    }

    // Check owner
    if (comment.userId !== Number(userId)) {
      return res.status(403).json({
        message: "You are not authorized to update this comment.",
      });
    }

    await comment.update({
      content,
    });

    res.status(200).json({
      message: "Comment updated.",
    });
  } catch (error) {
    res.status(400).json({
      message: "Validation error",
      error: error.message,
    });
  }
};



const findOrCreateComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;

    const [comment, created] = await Comment.findOrCreate({
      where: {
        postId,
        userId,
        content,
      },
      defaults: {
        postId,
        userId,
        content,
      },
    });

    res.status(200).json({
      comment,
      created,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to find or create comment",
      error: error.message,
    });
  }
};


const searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    const comments = await Comment.findAll({
      where: {
        content: {
          [Op.like]: `%${word}%`,
        },
      },
    });

    if (comments.length === 0) {
      return res.status(404).json({
        message: "no comments found.",
      });
    }

    res.status(200).json({
      count: comments.length,
      comments,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to search comments",
      error: error.message,
    });
  }
};


const getNewestComments = async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await Comment.findAll({
      where: {
        postId,
      },
      attributes: ["id", "content", "createdAt"],
      order: [["createdAt", "DESC"]],
      limit: 3,
    });

    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve newest comments",
      error: error.message,
    });
  }
};
const getSpecificComment = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findByPk(id, {
      include: [
        {
          model: User,
          attributes: ["id", "name"],
        },
        {
          model: Post,
          attributes: ["id", "title"],
        },
      ],
    });

    if (!comment) {
      return res.status(404).json({
        message: "comment not found.",
      });
    }

    res.status(200).json(comment);
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve comment",
      error: error.message,
    });
  }
};

module.exports = {
  createBulkComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getSpecificComment,
};