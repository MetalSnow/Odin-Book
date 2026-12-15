const express = require('express');
const { getAllMessages } = require('../controllers/follow.controller');
const { isAuth } = require('../middlewares/authMiddleware');

const messageRouter = express.Router();

messageRouter.use(isAuth);

messageRouter.get('/messages/:friendId', getAllMessages);
// messageRouter.get('/followers/:userId', getFollowers);
// messageRouter.post('/follow/:userId', createFollow);
// messageRouter.delete('/follow/:userId', removeFollow);

module.exports = messageRouter;
