import { NextResponse } from 'next/server';

const LTV_PERCENTAGE = 0.40; // 40% Loan-to-Value

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      clientName,
      clientCpf,
      clientPhone,
      clientEmail,
      paidAmount,
      administratorName,
      quotaGroup,
      quotaNumber,
      requestType, // 'credit' | 'sell'
      notes,
    } = body;

    if (!clientCpf || !paidAmount || !clientPhone) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: clientCpf, paidAmount, clientPhone',
        },
        { status: 400 }
      );
    }

    const requestedAmount = Number(paidAmount) * LTV_PERCENTAGE;
    const leadId = `CL-${Date.now()}`;

    // In production, save to Supabase:
    // const { data, error } = await supabase.from('credit_leads').insert({ ... });

    // Send WhatsApp notification to back-office (via Twilio / Z-API / etc.)
    // await notifyBackOffice({ leadId, clientName, paidAmount, requestedAmount });

    // Send confirmation to client via email (via Resend / SendGrid / etc.)
    // await sendClientConfirmation({ email: clientEmail, leadId, requestedAmount });

    return NextResponse.json({
      success: true,
      leadId,
      requestType,
      summary: {
        clientName,
        clientPhone,
        paidAmount: Number(paidAmount),
        requestedAmount: requestedAmount,
        ltvPercentage: LTV_PERCENTAGE * 100,
        administratorName: administratorName || null,
        quotaReference: quotaGroup && quotaNumber ? `Grupo ${quotaGroup} / Cota ${quotaNumber}` : null,
        notes: notes || null,
        estimatedResponse: '2 horas úteis',
        status: 'under_review',
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const limit = Number(searchParams.get('limit') ?? 50);

  // In production, fetch from Supabase with RLS (only super_admin sees all)
  return NextResponse.json({
    status: 'ok',
    message: 'Credit Leads API — ConsórcioPRO',
    filter: { status, limit },
    note: 'Connect to Supabase to fetch real data',
  });
}
