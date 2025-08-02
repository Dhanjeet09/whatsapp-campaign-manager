export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const campaigns = [
      {
        id: 'camp_001',
        name: 'Summer Sale 2024',
        description: 'Promotional campaign for summer products',
        type: 'broadcast',
        status: 'active',
        audienceSize: 5420,
        messagesSent: 5420,
        deliveryRate: 98.5,
        openRate: 87.2,
        clickRate: 12.4,
        createdAt: '2024-07-15T10:00:00Z'
      }
    ];

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedCampaigns = campaigns.slice(startIndex, endIndex);

    return Response.json({
      success: true,
      data: {
        campaigns: paginatedCampaigns,
        pagination: {
          page,
          limit,
          total: campaigns.length,
          totalPages: Math.ceil(campaigns.length / limit)
        }
      }
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to fetch campaigns' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const campaignData = await request.json();

    if (!campaignData.name || !campaignData.message?.content) {
      return Response.json({
        success: false,
        error: 'Campaign name and message content are required'
      }, { status: 400 });
    }

    const campaignId = `camp_${Date.now()}`;
    const newCampaign = {
      id: campaignId,
      ...campaignData,
      status: 'created',
      createdAt: new Date().toISOString()
    };

    return Response.json({
      success: true,
      message: 'Campaign created successfully',
      data: newCampaign
    }, { status: 201 });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to create campaign' },
      { status: 500 }
    );
  }
}
