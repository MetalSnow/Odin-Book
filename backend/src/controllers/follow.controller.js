const asyncHandler = require('express-async-handler');
const { prisma } = require('../lib/prisma');

const getFollowing = asyncHandler(async (req, res) => {
  const userId = Number(req.params.userId);

  const data = await prisma.follow.findMany({
    where: {
      follower: userId,
    },
    select: {
      following: true,
    },
  });

  const filteredData = data.map((obj) => obj.following);

  const following = await prisma.user.findMany({
    where: {
      id: {
        in: filteredData,
      },
    },
    omit: {
      password: true,
    },
  });

  res.json({
    success: true,
    data: following,
  });
});

const getFollowers = asyncHandler(async (req, res) => {
  const userId = Number(req.params.userId);

  const data = await prisma.follow.findMany({
    where: {
      following: userId,
    },
    select: {
      follower: true,
    },
  });

  const filteredData = data.map((obj) => obj.follower);

  const followers = await prisma.user.findMany({
    where: {
      id: {
        in: filteredData,
      },
    },
    omit: {
      password: true,
    },
  });

  res.json({ success: true, data: followers });
});

const createFollow = asyncHandler(async (req, res) => {
  const currentUserId = req.user.id;
  const followingId = Number(req.params.userId);

  await prisma.follow.create({
    data: {
      follower: currentUserId,
      following: followingId,
    },
  });

  res.json({
    success: true,
    message: 'The user has been followed.',
  });
});

const removeFollow = asyncHandler(async (req, res) => {
  const currentUserId = req.user.id;
  const followingId = Number(req.params.userId);

  await prisma.follow.delete({
    where: {
      follower_following: { follower: currentUserId, following: followingId },
    },
  });

  res.json({
    success: true,
    message: 'The user has been unfollowed.',
  });
});

module.exports = { getFollowing, getFollowers, createFollow, removeFollow };
