const asyncHandler = require('express-async-handler');
const { prisma } = require('../lib/prisma');

const getAllMessages = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const friendId = Number(req.params.friendId);

  const messages = await prisma.message.findMany({
    where: {
      OR: [
        {
          senderId: userId,
          receiverId: friendId,
        },
        {
          senderId: friendId,
          receiverId: userId,
        },
      ],

      AND: {
        OR: [
          {
            deletedBy: null,
          },
          {
            NOT: {
              deletedBy: userId,
            },
          },
        ],
      },
    },
    orderBy: { createdAt: 'asc' },
  });

  res.json({
    success: true,
    data: messages,
  });
});

module.exports = { getAllMessages };
