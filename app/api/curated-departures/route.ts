import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function nairobiToday() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return new Date(`${parts}T00:00:00.000Z`);
}

export async function GET() {
  const journeys = await prisma.curatedJourney.findMany({ where: { active: true }, select: { packageCode: true } });
  const departures = await prisma.curatedDeparture.findMany({ where: { active: true, startDate: { gte: nairobiToday() }, packageCode: { in: journeys.map((journey) => journey.packageCode) } }, orderBy: { startDate: "asc" } });
  return NextResponse.json({ departures }, { headers: { "Cache-Control": "no-store" } });
}