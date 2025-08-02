export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const invoices = [
      {
        id: 'INV-2024-007',
        date: '2024-07-01T00:00:00Z',
        amount: 79.00,
        status: 'paid',
        plan: 'Professional',
        downloadUrl: '/api/billing/invoices/INV-2024-007/download'
      },
      {
        id: 'INV-2024-006',
        date: '2024-06-01T00:00:00Z',
        amount: 79.00,
        status: 'paid',
        plan: 'Professional',
        downloadUrl: '/api/billing/invoices/INV-2024-006/download'
      }
    ];

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedInvoices = invoices.slice(startIndex, endIndex);

    return Response.json({
      success: true,
      data: {
        invoices: paginatedInvoices,
        pagination: {
          page,
          limit,
          total: invoices.length,
          totalPages: Math.ceil(invoices.length / limit)
        }
      }
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to fetch invoices' },
      { status: 500 }
    );
  }
}
