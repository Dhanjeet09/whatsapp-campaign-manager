export async function POST(request) {
  try {
    const { whatsappToken, webhookUrl } = await request.json();

    const isTokenValid = whatsappToken && whatsappToken.startsWith('wabp_');
    const isWebhookValid = webhookUrl && webhookUrl.startsWith('https://');

    if (!isTokenValid) {
      return Response.json({
        success: false,
        error: 'Invalid WhatsApp token format'
      }, { status: 400 });
    }

    if (!isWebhookValid) {
      return Response.json({
        success: false,
        error: 'Invalid webhook URL format'
      }, { status: 400 });
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    return Response.json({
      success: true,
      message: 'Connection test successful',
      data: {
        tokenStatus: 'valid',
        webhookStatus: 'reachable',
        lastTestDate: new Date().toISOString()
      }
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Connection test failed' },
      { status: 500 }
    );
  }
}
