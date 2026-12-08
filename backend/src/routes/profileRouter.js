const express = require('express');
const {
  getProfile,
  updateProfile,
} = require('../controllers/profile.controller');
const { isAuth } = require('../middlewares/authMiddleware');

const profileRouter = express.Router();

profileRouter.use(isAuth);

profileRouter.get('/profile/:username', getProfile);
profileRouter.patch('/profile', updateProfile);

module.exports = profileRouter;
