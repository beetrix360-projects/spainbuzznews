import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { UserModel } from "@/lib/models/User";

const SignupSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  password: z.string().min(8).max(128),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = SignupSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Revisa el nombre, el correo electrónico y la contraseña." },
      { status: 400 },
    );
  }

  const name = parsed.data.name;
  const email = parsed.data.email.toLowerCase();

  try {
    await connectDB();

    const existing = await UserModel.findOne({ email }).select("_id").lean();
    if (existing) {
      return NextResponse.json(
        { error: "Ya existe una cuenta con este correo electrónico." },
        { status: 409 },
      );
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);

    await UserModel.create({
      name,
      email,
      passwordHash,
      role: "viewer",
      active: false,
    });

    return NextResponse.json(
      {
        success: true,
        pendingApproval: true,
        message: "Cuenta creada. Un administrador debe activarla antes de iniciar sesión.",
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { error: "No se pudo conectar con la base de datos." },
      { status: 500 },
    );
  }
}
