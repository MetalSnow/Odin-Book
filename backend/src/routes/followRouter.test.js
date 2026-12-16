const { prisma } = require('../lib/prisma');
const { store } = require('../middlewares/sessionMidlleware');
const { validSignup, loginDetails } = require('../tests/helpers');
const { app, request } = require('../tests/testApp');

describe('followRouter', () => {
  afterAll(async () => {
    store.stopInterval();
    await prisma.$disconnect();
  });

  const agent = request.agent(app);
  let user1;
  let user2;

  beforeAll(async () => {
    await prisma.$transaction([
      prisma.user.deleteMany(),
      prisma.$executeRaw`ALTER SEQUENCE "User_id_seq" RESTART WITH 1;`,
    ]);
    const res = await request(app).post('/signup').send(validSignup()); //user1 signup
    expect(res.status).toEqual(200);
    user1 = res.body.data;

    const res2 = await request(app)
      .post('/signup')
      .send(
        validSignup({
          username: 'max',
          email: 'Max10@gmail.com',
          password: 'qwerty123',
          confirmedPassword: 'qwerty123',
        }),
      ); //user 2 signup
    expect(res2.status).toEqual(200);
    user2 = res2.body.data;

    const res3 = await agent.post('/login').send(loginDetails()); //user1 login
    expect(res3.status).toEqual(200);

    console.log(user1, user2);
  });

  beforeEach(async () => {
    await prisma.follow.deleteMany();
  });

  describe('POST /follow/:userId', () => {
    test('returns success true with a message', async () => {
      const response = await agent.post(`/follow/${user2.id}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('The user has been followed.');
    });
  });

  describe('DELETE /follow/:userId', () => {
    test('returns success true with a message', async () => {
      //post follow
      const res = await agent.post(`/follow/${user2.id}`);
      expect(res.status).toBe(200);

      //remove follow
      const response = await agent.delete(`/follow/${user2.id}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('The user has been unfollowed.');
    });
  });

  describe('GET /following/:userId', () => {
    test('returns an empty array if user has 0 following', async () => {
      const response = await agent.get(`/following/${user1.id}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(0);
    });

    test('returns an array with the current following users ', async () => {
      const response = await agent.post(`/follow/${user2.id}`);
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);

      const res = await agent.get(`/following/${user1.id}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].id).toEqual(user2.id);
      expect(res.body.data[0].username).toEqual(user2.username);
    });
  });
  describe('GET /followers/:userId', () => {
    test('returns an empty array if user has 0 followers', async () => {
      const response = await agent.get(`/followers/${user1.id}`);
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveLength(0);
    });

    test('returns an array with the current followers users ', async () => {
      const response = await agent.post(`/follow/${user2.id}`);
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);

      const res = await agent.get(`/followers/${user2.id}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(1);
      expect(res.body.data[0].id).toEqual(user1.id);
      expect(res.body.data[0].username).toEqual(user1.username);
    });
  });
});
