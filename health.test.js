const request = require('supertest');
const app = require('./index')();

// Gracefully close server after tests
afterAll((done) => {
  app.get('app').close(done);
});

describe('Health Check Endpoint', () => {
  it('should return OK status', async () => {
    const response = await request(app)
      .get('/health')
      .expect(200);
    
    expect(response.body).toHaveProperty('status', 'OK');
    expect(response.body).toHaveProperty('timestamp');
  });

  it('should return 404 for unknown routes', async () => {
    await request(app)
      .get('/nonexistent')
      .expect(404);
  });
});
