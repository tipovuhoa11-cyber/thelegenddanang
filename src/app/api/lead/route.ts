import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { fullName, phone, email, interest, source, medium, campaign, submittedAt } = body;

    // Basic validation
    if (!fullName || !phone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 1. Tạo mã đơn hàng ngẫu nhiên: AI + 6 chữ số
    const orderId = `AI${Math.floor(100000 + Math.random() * 900000)}`;
    const amount = 19000;
    const status = "UNPAID";

    // URL Google Apps Script
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwYI688P5w_8QdqCMte0SQrueyrqv0kd8qNqkrRj44CR0iOjvVi3SHNIOR7DyVy-Q93rw/exec';

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({
        fullName,
        phone,
        email,
        interest,
        orderId,
        amount,
        status,
        source,
        medium,
        campaign,
        submittedAt: submittedAt || new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to send to Google Sheets');
    }

    const result = await response.json();

    if (result.result === 'success') {
      return NextResponse.json({ success: true, orderId, amount });
    } else {
      console.error("Apps Script Error:", result);
      return NextResponse.json({ error: "Apps Script error" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
