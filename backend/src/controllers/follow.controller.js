const asyncHandler = require('express-async-handler');
const { prisma } = require('../lib/prisma');

const getFollowing = asyncHandler(async (req, res) => {
  const userId = req.params.userId;

  const data = await prisma.follow.findMany({
    where: {
      follower: userId,
    },
    select: {
      following: true,
    },
  });

  const following = await prisma.user.findMany({
    where: {
      id: {
        in: data,
      },
    },
  });

  res.json({
    following,
  });
});

const getFollowers = asyncHandler(async (req, res) => {
  const userId = req.params.userId;

  const data = await prisma.follow.findMany({
    where: {
      following: userId,
    },
    select: {
      follower: true,
    },
  });

  const followers = await prisma.user.findMany({
    where: {
      id: {
        in: data,
      },
    },
  });

  res.json({
    followers,
  });
});

module.exports = { getFollowing, getFollowers };
