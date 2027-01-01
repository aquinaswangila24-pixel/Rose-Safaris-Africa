import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { parseIsoDate } from "@/lib/journey-validation";


function nairobiToday() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return new Date(`${parts}T00:00:00.000Z`);
}

export async function GET() {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  const departures = await prisma.curatedDeparture.findMany({ orderBy: [{ packageCode: "asc" }, { startDate: "asc" }] });
  return NextResponse.json({ departures });
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  try {
    const body = await request.json();
    const packageCode = typeof body.packageCode === "string" ? body.packageCode : "";
    const startDate = parseIsoDate(body.startDate);
    const endDate = parseIsoDate(body.endDate);
    const packageExists = await prisma.curatedJourney.findFirst({ where: { packageCode }, select: { packageCode: true } });
    if (!packageExists) return NextResponse.json({ error: "Select an active curated journey." }, { status: 400 });
    if (!startDate || !endDate || endDate <= startDate) return NextResponse.json({ error: "Enter valid departure dates." }, { status: 400 });
    if (startDate < nairobiToday()) return NextResponse.json({ error: "Departure date must be today or later in Nairobi time." }, { status: 400 });
    const departure = await prisma.curatedDeparture.create({ data: { packageCode, startDate, endDate } });
    return NextResponse.json({ departure }, { status: 201 });
  } catch (error) {
    console.error("Curated departure creation error", error);
    return NextResponse.json({ error: "Unable to add departure. It may already exist." }, { status: 400 });
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  try {
    const body = await request.json();
    if (typeof body.id !== "string") return NextResponse.json({ error: "Departure id is required." }, { status: 400 });
    const data: { active?: boolean; startDate?: Date; endDate?: Date } = {};
    if (typeof body.active === "boolean") data.active = body.active;
    if (body.startDate !== undefined || body.endDate !== undefined) {
      const current = await prisma.curatedDeparture.findUnique({ where: { id: body.id } });
      if (!current) return NextResponse.json({ error: "Departure not found." }, { status: 404 });
      const parsedStart = body.startDate !== undefined ? parseIsoDate(body.startDate) : current.startDate;
      const parsedEnd = body.endDate !== undefined ? parseIsoDate(body.endDate) : current.endDate;
      if (!parsedStart || !parsedEnd || parsedEnd <= parsedStart) {
        return NextResponse.json({ error: "Enter valid departure dates." }, { status: 400 });
      }
      if ((body.startDate !== undefined || body.endDate !== undefined) && parsedStart < nairobiToday()) {
        return NextResponse.json({ error: "Departure date must be today or later in Nairobi time." }, { status: 400 });
      }
      data.startDate = parsedStart;
      data.endDate = parsedEnd;
    }
    if (Object.keys(data).length === 0) return NextResponse.json({ error: "No changes supplied." }, { status: 400 });
    try {
      const departure = await prisma.curatedDeparture.update({ where: { id: body.id }, data });
      return NextResponse.json({ departure });
    } catch {
      return NextResponse.json({ error: "Unable to update departure. That date may already exist." }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ error: "Unable to update departure." }, { status: 400 });
  }
}


export async function DELETE(request: Request) {
  const auth = await requireAdmin();
  if (auth.response) return auth.response;
  try {
    const body = await request.json();
    if (typeof body.id !== "string") return NextResponse.json({ error: "Departure id is required." }, { status: 400 });
    await prisma.curatedDeparture.delete({ where: { id: body.id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to delete departure." }, { status: 400 });
  }
}
