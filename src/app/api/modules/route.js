import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// GET /api/modules — fetch all
export async function GET() {
  try {
    const modules = await prisma.module.findMany({
      orderBy: { createdAt: "asc" },
    });
    return NextResponse.json(modules);
  } catch (err) {
    console.error("[GET /api/modules]", err);
    return NextResponse.json({ error: "Failed to fetch modules" }, { status: 500 });
  }
}

// POST /api/modules — create one
export async function POST(request) {
  try {
    const body = await request.json();
    const module = await prisma.module.create({
      data: {
        number:  body.number,
        name:    body.name,
        ui:      Number(body.ui),
        ao:      Number(body.ao),
        do:      Number(body.do),
        size:    Number(body.size),
        hsnCode: body.hsnCode,
        coo:     body.coo,
        price:   Number(body.price),
      },
    });
    return NextResponse.json(module, { status: 201 });
  } catch (err) {
    console.error("[POST /api/modules]", err);
    return NextResponse.json({ error: "Failed to create module" }, { status: 500 });
  }
}