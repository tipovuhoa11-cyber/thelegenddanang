import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get("orderId");

    if (!orderId) {
      return NextResponse.json({ error: "Missing orderId" }, { status: 400 });
    }

    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwYI688P5w_8QdqCMte0SQrueyrqv0kd8qNqkrRj44CR0iOjvVi3SHNIOR7DyVy-Q93rw/exec';
    
    const response = await fetch(`${GOOGLE_SCRIPT_URL}?orderId=${orderId}`, {
      method: "GET",
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error('Failed to fetch from Apps Script');
    }

    const result = await response.json();
    return NextResponse.json(result);
  } catch (error) {
    console.error("Check payment error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
