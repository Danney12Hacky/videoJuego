import { NextResponse } from "next/server";
//Importamos el cliente de prisma para poder interactuar con la base de datos
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();
// Buscar por id
export async function GET(request, { params }) {
  try {
    const id_category = parseInt(params.id);
    const category = await prisma.Category.findUnique({
      where: { id_category: id_category }
    });

    if (!category) {
      return NextResponse.json({ error: "Intentamos buscarlo... pero hasta Google se rindió." }, { status: 404 });
    }
    
    return NextResponse.json(category);
  } catch (error) {
    console.error("Error 404: Usuario tomando vacaciones indefinidas. ", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

//Para actualizar los datos que estan en la base de datos
export async function DELETE(request, { params }) {
  try {
    const id_category = parseInt(params.id);
    const category = await prisma.Category.delete({
      where: { id_category: id_category }
    });
    return NextResponse.json({ message: "La categoría se fue... y no volverá." });
  } catch (error) {
    console.error("Error al eliminar juego:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
//Actualizamos un categoria por su id
export async function PUT(request, { params }) {
    try {
        const id_category = parseInt(params.id);
        const json = await request.json();
        const { name } = json;

        const categoryUpdate = await prisma.Category.update({
            where: { id_category: id_category },
            data: {
                name: name
            },
        });

        return NextResponse.json(categoryUpdate);
    } catch (error) {
        console.error("Error al actualizar la categoría: ", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}


