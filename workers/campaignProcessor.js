import { Worker } from 'bullmq';
import { getRedisClient } from '../src/lib/redis.js';
import { connectToDatabase } from '../src/lib/db.js';

const connection = getRedisClient();

const worker = new Worker('campaign-processing', async (job) => {
  const { campaignId, contacts, message } = job.data;
  
  console.log(`Starting campaign ${campaignId} processing...`);
  
  const { db } = await connectToDatabase();
  const messageLogCollection = db.collection('messageLogs');
  
  const results = [];
  
  for (const contact of contacts) {
    try {
      // Simulate WhatsApp API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Log successful send
      await messageLogCollection.insertOne({
        campaignId,
        contactId: contact.id,
        phone: contact.phone,
        status: 'sent',
        messageId: `msg_${Date.now()}_${contact.id}`,
        timestamp: new Date()
      });
      
      results.push({
        contactId: contact.id,
        status: 'sent'
      });
      
      console.log(`Message sent to ${contact.phone}`);
    } catch (error) {
      console.error(`Failed to send to ${contact.phone}:`, error);
      
      await messageLogCollection.insertOne({
        campaignId,
        contactId: contact.id,
        phone: contact.phone,
        status: 'failed',
        error: error.message,
        timestamp: new Date()
      });
      
      results.push({
        contactId: contact.id,
        status: 'failed',
        error: error.message
      });
    }
  }
  
  console.log(`Campaign ${campaignId} processing completed`);
  return results;
}, { connection });

worker.on('completed', (job) => {
  console.log(`Job ${job.id} completed successfully`);
});

worker.on('failed', (job, err) => {
  console.error(`Job ${job.id} failed:`, err);
});

export default worker;
