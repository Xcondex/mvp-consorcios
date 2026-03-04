import { NextResponse } from 'next/server';

const ASAAS_API_KEY = process.env.ASAAS_API_KEY || '';
const ASAAS_API_URL = process.env.ASAAS_SANDBOX === 'true'
  ? 'https://sandbox.asaas.com/api/v3'
  : 'https://api.asaas.com/api/v3';

const PLATFORM_TAKE_RATE = 0.075; // 7.5% default

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { buyerName, buyerCpf, buyerEmail, quotaId, askingPrice, sellerWalletId, brokerId } = body;

    if (!quotaId || !askingPrice || !buyerCpf) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: quotaId, askingPrice, buyerCpf' },
        { status: 400 }
      );
    }

    // The Mathematics of the Toll
    const platformFeeValue = askingPrice * PLATFORM_TAKE_RATE;
    const sellerValue = askingPrice - platformFeeValue;

    // If Asaas API key is not configured, return mock response for development
    if (!ASAAS_API_KEY) {
      return NextResponse.json({
        success: true,
        mock: true,
        qrCodeUrl: `https://sandbox.asaas.com/i/mock-invoice-${quotaId}`,
        pixCode: `00020126580014br.gov.bcb.pix0136${quotaId}5204000053039865802BR5913CONSORCIOSPRO6009SAOPAULO62140510${Math.random().toString(36).slice(2, 12)}6304ABCD`,
        transactionId: `mock_${Date.now()}`,
        breakdown: {
          totalAmount: askingPrice,
          platformFee: platformFeeValue,
          sellerAmount: sellerValue,
          takeRatePercentage: PLATFORM_TAKE_RATE * 100,
        },
      });
    }

    // Step 1: Create or retrieve customer in Asaas
    const customerRes = await fetch(`${ASAAS_API_URL}/customers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'access_token': ASAAS_API_KEY,
      },
      body: JSON.stringify({
        name: buyerName,
        cpfCnpj: buyerCpf.replace(/\D/g, ''),
        email: buyerEmail,
        notificationDisabled: false,
      }),
    });

    const customerData = await customerRes.json();
    if (!customerRes.ok) {
      throw new Error(customerData.errors?.[0]?.description || 'Failed to create customer');
    }

    // Step 2: Create PIX payment with Split (The Escrow Mechanism)
    const paymentRes = await fetch(`${ASAAS_API_URL}/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'access_token': ASAAS_API_KEY,
      },
      body: JSON.stringify({
        customer: customerData.id,
        billingType: 'PIX',
        value: askingPrice,
        dueDate: new Date().toISOString().split('T')[0],
        description: `Compra Protegida — Cota de Consórcio #${quotaId}`,
        externalReference: quotaId,
        // THE ESCROW SPLIT MECHANISM
        split: sellerWalletId
          ? [
              {
                walletId: sellerWalletId,
                fixedValue: sellerValue,
                // PENDING = funds are locked until admin releases
                // The difference (platformFeeValue) auto-deposits to master wallet
              },
            ]
          : undefined,
      }),
    });

    const paymentData = await paymentRes.json();
    if (!paymentRes.ok) {
      throw new Error(paymentData.errors?.[0]?.description || 'Gateway error creating payment');
    }

    // Step 3: Fetch PIX QR code
    const pixRes = await fetch(`${ASAAS_API_URL}/payments/${paymentData.id}/pixQrCode`, {
      headers: { 'access_token': ASAAS_API_KEY },
    });
    const pixData = pixRes.ok ? await pixRes.json() : null;

    return NextResponse.json({
      success: true,
      qrCodeUrl: paymentData.invoiceUrl,
      pixCode: pixData?.payload,
      pixQrCodeImage: pixData?.encodedImage,
      transactionId: paymentData.id,
      breakdown: {
        totalAmount: askingPrice,
        platformFee: platformFeeValue,
        sellerAmount: sellerValue,
        takeRatePercentage: PLATFORM_TAKE_RATE * 100,
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: message }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    message: 'Checkout API (Escrow Split) — ConsórcioPRO',
    sandbox: process.env.ASAAS_SANDBOX === 'true',
  });
}
