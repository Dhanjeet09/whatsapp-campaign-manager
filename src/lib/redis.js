import { createClient } from 'redis';

const redis = createClient({
  url: process.env.REDIS_URL,
  socket: {
    reconnectStrategy: retries => Math.min(retries * 50, 2000),
  },
});

redis.on('error', err => console.error('❌ Redis error:', err));
await redis.connect();

export default redis;
