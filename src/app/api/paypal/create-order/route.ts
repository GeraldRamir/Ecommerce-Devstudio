import { NextResponse } from "next/server";
import { isPlanId } from "@/lib/plans";
import { createPaypalOrder } from "@/lib/paypal";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { planId?: string };
    if (!isPlanId(body.planId)) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const order = await createPaypalOrder(body.planId);
    return NextResponse.json({ id: order.id, approveUrl: order.approveUrl });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Order failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
