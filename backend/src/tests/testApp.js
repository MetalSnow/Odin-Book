const request = require('supertest');
const express = require('express');
const userRouter = require('../routes/userRouter');
const errorHandler = require('../middlewares/errorHandler');
const authRouter = require('../routes/authRouter');
const { sessionMiddleware } = require('../middlewares/sessionMidlleware');
const passport = require('../config/passport');
const profileRouter = require('../routes/profileRouter');
const followRouter = require('../routes/followRouter');
const messageRouter = require('../routes/messageRouter');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(sessionMiddleware);
app.use(passport.session());

app.use(authRouter);
app.use(userRouter);
app.use(profileRouter);
app.use(followRouter);
app.use(messageRouter);

app.use(errorHandler);

module.exports = { request, app };
