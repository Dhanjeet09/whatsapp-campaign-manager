import connectDB from '@/lib/db';
import MessageLog from '@/models/MessageLog';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const campaignId = searchParams.get('campaignId');

  const stream = new ReadableStream({
    async start(controller) {
      await connectDB();
      let lastCount = 0;

      const sendData = async () => {
        const logs = await MessageLog.find({ campaignId }).sort({ timestamp: -1 }).limit(10);
        if (logs.length !== lastCount) {
          controller.enqueue(`data: ${JSON.stringify(logs)}\n\n`);
          lastCount = logs.length;
        }
      };

      const interval = setInterval(sendData, 2000);

      req.signal?.addEventListener('abort', () => clearInterval(interval));
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
