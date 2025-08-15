import { NextResponse } from "next/server";
import { PrismaClient } from "@/app/generated/prisma";
import { writeFile } from "fs/promises";
import path from "path";

const prisma = new PrismaClient();
//Para listar los datos que estan en la base de datos

export async function GET(){
    const game= await prisma.Game.findMany();
    return NextResponse.json(game);

}
//Para insertar un nuevo juego en la base de datos
export async function POST(request) {
  try {
    // Parseamos multipart/form-data
    const formData = await request.formData();

    const title = formData.get("title");
    const platform_id = parseInt(formData.get("platform_id"));
    const category_id = parseInt(formData.get("category_id"));
    const year = parseInt(formData.get("year"));
    const file = formData.get("cover"); // la imagen

    let filePath = null;

    if (file && file.name) {
      // Guardar en /public/uploads
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadDir = path.join(process.cwd(), "public", "uploads");
      const fileName = Date.now() + "-" + file.name.replace(/\s/g, "_");
      filePath = `/uploads/${fileName}`;

      await writeFile(path.join(uploadDir, fileName), buffer);
    }

    // Guardamos en la BD con Prisma
    const game = await prisma.Game.create({
      data: {
        title,
        platform_id,
        category_id,
        cover: filePath, // ruta de la imagen
        year,
      },
    });

    return NextResponse.json(game);
  } catch (error) {
    console.error("Error al registrar juego:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}