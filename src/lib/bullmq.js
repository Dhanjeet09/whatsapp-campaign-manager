import { Queue } from 'bullmq';
import redis from './redis.js';

const campaignQueue = new Queue('whatsappQueue', {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 5000,
    },
  },
});

export default campaignQueue;
