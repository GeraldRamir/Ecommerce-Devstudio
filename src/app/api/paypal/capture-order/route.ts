import { NextResponse } from "next/server";
import { getPlan } from "@/lib/plans";
import { capturePaypalOrder } from "@/lib/paypal";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { orderID?: string; planId?: string };
    if (!body.orderID) {
      return NextResponse.json({ error: "Missing order" }, { status: 400 });
    }

    const captured = await capturePaypalOrder(body.orderID);
    const plan = captured.planId ? getPlan(captured.planId) : body.planId ? getPlan(body.planId) : null;

    if (body.planId && captured.planId && body.planId !== captured.planId) {
      return NextResponse.json({ error: "Plan mismatch" }, { status: 409 });
    }

    return NextResponse.json({
      ...captured,
      plan,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Capture failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
