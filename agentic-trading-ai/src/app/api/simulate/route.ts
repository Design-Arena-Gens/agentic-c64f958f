import { NextResponse } from "next/server";
import { simulateTrading } from "@/lib/trading";
import { TradingSimulationRequest } from "@/types/trading";

type Payload = {
  capital?: number;
  buyThreshold?: number;
  sellThreshold?: number;
  maxHoldBars?: number;
};

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Payload;

    const initialCapital = Number(body.capital);
    const buyThreshold = Number(body.buyThreshold ?? 0.6);
    const sellThreshold = Number(body.sellThreshold ?? 0.4);
    const maxHoldBars = Math.max(1, Number(body.maxHoldBars ?? 10));

    if (!Number.isFinite(initialCapital) || initialCapital <= 0) {
      return NextResponse.json(
        { error: "Initial capital must be a positive number." },
        { status: 400 },
      );
    }

    if (
      !Number.isFinite(buyThreshold) ||
      !Number.isFinite(sellThreshold) ||
      buyThreshold <= sellThreshold
    ) {
      return NextResponse.json(
        {
          error:
            "Buy threshold must be greater than sell threshold and both must be valid numbers.",
        },
        { status: 400 },
      );
    }

    const payload: TradingSimulationRequest = {
      initialCapital,
      buyThreshold,
      sellThreshold,
      maxHoldBars,
    };

    const report = simulateTrading(payload);

    return NextResponse.json(report);
  } catch (error) {
    console.error("[simulate] error", error);
    return NextResponse.json(
      { error: "Unable to generate simulation report." },
      { status: 500 },
    );
  }
}
