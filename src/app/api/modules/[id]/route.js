import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// PUT /api/modules/[id] — update one
export async function PUT(request, { params }) {
  try {
    const { id } = await params;

    const body = await request.json();

    const module = await prisma.module.update({
      where: {
        id: Number(id),
      },
      data: {
        number: body.number,
        name: body.name,
        ui: Number(body.ui),
        ao: Number(body.ao),
        do: Number(body.do),
        size: Number(body.size),
        hsnCode: body.hsnCode,
        coo: body.coo,
        price: Number(body.price),
      },
    });

    return NextResponse.json(module);
  } catch (err) {
    console.error("[PUT /api/modules/:id]", err);

    return NextResponse.json(
      { error: "Failed to update module" },
      { status: 500 }
    );
  }
}

// DELETE /api/modules/[id] — delete one
export async function DELETE(_, { params }) {
  try {
    const { id } = await params;

    await prisma.module.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[DELETE /api/modules/:id]", err);

    return NextResponse.json(
      { error: "Failed to delete module" },
      { status: 500 }
    );
  }
}