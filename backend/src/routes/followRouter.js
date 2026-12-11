const express = require('express');
const {
  getFollowing,
  getFollowers,
  createFollow,
  removeFollow,
} = require('../controllers/follow.controller');
const { isAuth } = require('../middlewares/authMiddleware');

const followRouter = express.Router();

followRouter.use(isAuth);

followRouter.get('/following/:userId', getFollowing);
followRouter.get('/followers/:userId', getFollowers);
followRouter.post('/follow/:userId', createFollow);
followRouter.delete('/follow/:userId', removeFollow);

module.exports = followRouter;
