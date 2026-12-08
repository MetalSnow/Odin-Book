const express = require('express');
const {
  getFollowing,
  getFollowers,
} = require('../controllers/follow.controller');
const { isAuth } = require('../middlewares/authMiddleware');

const followRouter = express.Router();

followRouter.use(isAuth);

followRouter.get('/following/:userId', getFollowing);
followRouter.get('/followers/:userId', getFollowers);

module.exports = followRouter;
