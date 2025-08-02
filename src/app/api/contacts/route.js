export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');

    const contacts = [
      { id: 'cont_001', name: 'John Smith', phone: '+1234567890', tags: ['customer', 'vip'] },
      { id: 'cont_002', name: 'Jane Doe', phone: '+1234567891', tags: ['lead'] }
    ];

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedContacts = contacts.slice(startIndex, endIndex);

    return Response.json({
      success: true,
      data: {
        contacts: paginatedContacts,
        pagination: {
          page,
          limit,
          total: contacts.length,
          totalPages: Math.ceil(contacts.length / limit)
        }
      }
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to fetch contacts' },
      { status: 500 }
    );
  }
}
