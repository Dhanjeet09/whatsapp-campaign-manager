export async function GET(request) {
  try {
    const subscription = {
      plan: {
        name: 'Professional',
        price: { monthly: 79, yearly: 790 },
        billingPeriod: 'monthly',
        features: [
          'Up to 10,000 contacts',
          '50,000 messages/month',
          'Advanced templates',
          'Priority support',
          'Analytics'
        ]
      },
      usage: {
        messages: { used: 32450, limit: 50000 },
        contacts: { used: 7230, limit: 10000 }
      },
      nextBilling: {
        date: '2024-08-01T00:00:00Z',
        amount: 79.00
      },
      paymentMethod: {
        type: 'credit_card',
        last4: '4242',
        brand: 'visa',
        expiryMonth: 12,
        expiryYear: 2026,
        isDefault: true
      }
    };

    return Response.json({ success: true, data: subscription });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to fetch subscription' },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const { planName, billingPeriod } = await request.json();

    const validPlans = ['starter', 'professional', 'enterprise'];
    const validPeriods = ['monthly', 'yearly'];

    if (!validPlans.includes(planName.toLowerCase())) {
      return Response.json(
        { success: false, error: 'Invalid plan selected' },
        { status: 400 }
      );
    }

    if (!validPeriods.includes(billingPeriod)) {
      return Response.json(
        { success: false, error: 'Invalid billing period' },
        { status: 400 }
      );
    }

    return Response.json({
      success: true,
      message: 'Subscription updated successfully',
      data: { planName, billingPeriod }
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to update subscription' },
      { status: 500 }
    );
  }
}
