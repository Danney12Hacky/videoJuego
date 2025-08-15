import { NextResponse } from "next/server";
//Importamos el cliente de prisma para poder interactuar con la base de datos
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();
// Buscar por id
export async function GET(request, { params }) {
  try {
    const id_user = parseInt(params.id);
    const user = await prisma.Users.findUnique({
      where: { id_user: id_user }
    });

    if (!user) {
      return NextResponse.json({ error: "Intentamos buscarlo... pero hasta Google se rindió." }, { status: 404 });
    }
    
    return NextResponse.json(user);
  } catch (error) {
    console.error("Error 404: Usuario tomando vacaciones indefinidas. ", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

//Para actualizar los datos que estan en la base de datos
export async function DELETE(request, { params }) {
  try {
    const id_user = parseInt(params.id);
    const user = await prisma.Users.delete({
      where: { id_user: id_user }
    });
    return NextResponse.json({ message: "El usuario se fue... y no volverá." });
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
//Actualizamos un usuario por su id
export async function PUT(request, { params }) {
    try {
        const id_user = parseInt(params.id);
        const json = await request.json();
        const { fullname, email, password } = json;

        const userUpdate = await prisma.Users.update({
            where: { id_user: id_user },
            data: {
                fullname: fullname,
                email: email,
                password: password,
            },
        });

        return NextResponse.json(userUpdate);
    } catch (error) {
        console.error("Error al actualizar el usuario: ", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

