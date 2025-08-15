import { NextResponse } from "next/server";
//Importamos el cliente de prisma para poder interactuar con la base de datos
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();
// Buscar por id
export async function GET(request, { params }) {
  try {
    const id_game = parseInt(params.id);
    const game = await prisma.Game.findUnique({
      where: { id_game: id_game }
    });

    if (!game) {
      return NextResponse.json({ error: "Intentamos buscarlo... pero hasta Google se rindió." }, { status: 404 });
    }
    
    return NextResponse.json(game);
  } catch (error) {
    console.error("Error 404: Usuario tomando vacaciones indefinidas. ", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

//Para actualizar los datos que estan en la base de datos
export async function DELETE(request, { params }) {
  try {
    const id_game = parseInt(params.id);
    const game = await prisma.Game.delete({
      where: { id_game: id_game }
    });
    return NextResponse.json({ message: "El juego se fue... y no volverá." });
  } catch (error) {
    console.error("Error al eliminar juego:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
//Actualizamos un juego por su id
export async function PUT(request) {
  try {
    const formData = await request.formData();

    const id_game = parseInt(formData.get("id_game")); // ID del juego a editar
    const title = formData.get("title");
    const platform_id = parseInt(formData.get("platform_id"));
    const category_id = parseInt(formData.get("category_id"));
    const year = parseInt(formData.get("year"));
    const file = formData.get("cover");

    let filePath = null;

    if (file && file.name) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadDir = path.join(process.cwd(), "public", "uploads");
      const fileName = Date.now() + "-" + file.name.replace(/\s/g, "_");
      filePath = `/uploads/${fileName}`;

      await writeFile(path.join(uploadDir, fileName), buffer);
    }

    const game = await prisma.Game.update({
      where: { id_game },
      data: {
        title,
        platform_id,
        category_id,
        year,
        ...(filePath && { cover: filePath }), 
      },
    });

    return NextResponse.json(game);
  } catch (error) {
    console.error("Error al editar juego:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}