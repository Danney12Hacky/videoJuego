import { NextResponse } from "next/server";
//Importamos el cliente de prisma para poder interactuar con la base de datos
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();
//Para listar los datos que estan en la base de datos

export async function GET(){
    const user= await prisma.Users.findMany();
    return NextResponse.json(user);

}
//Para insertar un nuevo usuario en la base de datos
export async function POST(request){
    let json=await request.json();
    const user = await prisma.Users.create(
        {
            data: {
                fullname: json.fullname,
                email: json.email,
                password: json.password,
            }
        }
);
    return NextResponse.json(user);
}