import { NextResponse } from "next/server";
//Importamos el cliente de prisma para poder interactuar con la base de datos
import { prisma } from "@/lib/prisma";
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

// Actualizar un juego
export async function PUT(req, { params }) {
  const { id } = params;
  const data = await req.json();
  try {
    const updated = await prisma.game.update({
      where: { id_game: Number(id) },
      data: {
        title: data.title,
        platform_id: Number(data.platform_id),
        category_id: Number(data.category_id),
        year: Number(data.year),
        cover: data.cover, // puedes manejar upload aparte
      },
    });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
