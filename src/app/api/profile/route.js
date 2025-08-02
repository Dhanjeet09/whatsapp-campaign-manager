export async function GET(request) {
  try {
    const profile = {
      id: 'user_123',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1 (555) 123-4567',
      company: 'Digital Marketing Co.',
      position: 'Marketing Manager',
      location: 'New York, NY',
      timezone: 'America/New_York',
      bio: 'Experienced marketing professional specializing in WhatsApp campaigns.',
      website: 'https://johnmarketingpro.com',
      avatar: null,
      accountInfo: {
        memberSince: '2024-01-15T00:00:00Z',
        accountStatus: 'active',
        plan: 'professional'
      }
    };

    return Response.json({ success: true, data: profile });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to fetch profile' },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const profileUpdates = await request.json();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (profileUpdates.email && !emailRegex.test(profileUpdates.email)) {
      return Response.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      );
    }

    if (!profileUpdates.firstName || !profileUpdates.lastName) {
      return Response.json(
        { success: false, error: 'First name and last name are required' },
        { status: 400 }
      );
    }

    return Response.json({
      success: true,
      message: 'Profile updated successfully',
      data: profileUpdates
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to update profile' },
      { status: 500 }
    );
  }
}
