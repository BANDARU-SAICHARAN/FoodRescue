
import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";

export async function POST(request: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { message: "Please sign in first" },
        { status: 401 }
      );
    }

    const clerkUser = await currentUser();

    if (!clerkUser) {
      return NextResponse.json(
        { message: "Clerk user not found" },
        { status: 404 }
      );
    }

    const body = await request.json();

    const { name, role, organizationName, address } = body;

    const allowedRoles = ["DONOR", "NGO", "VOLUNTEER"];

    if (
      typeof name !== "string" ||
      !name.trim() ||
      !allowedRoles.includes(role) ||
      typeof organizationName !== "string" ||
      !organizationName.trim() ||
      typeof address !== "string" ||
      !address.trim()
    ) {
      return NextResponse.json(
        { message: "Please fill in all required fields correctly" },
        { status: 400 }
      );
    }

    const email = clerkUser.emailAddresses.find(
      (item) => item.id === clerkUser.primaryEmailAddressId
    )?.emailAddress;

    if (!email) {
      return NextResponse.json(
        { message: "Primary email not found" },
        { status: 400 }
      );
    }

    const result = await prisma.$transaction(async (tx) => {
      const existingUser = await tx.user.findFirst({
        where: {
          OR: [
            { clerkId: userId },
            { email: email },
          ],
        },
      });

      const user = existingUser
        ? await tx.user.update({
            where: { id: existingUser.id },
            data: {
              clerkId: userId,
              name: name.trim(),
              email,
              role: role as Role,
            },
          })
        : await tx.user.create({
            data: {
              clerkId: userId,
              name: name.trim(),
              email,
              role: role as Role,
            },
          });

      const organization = await tx.organization.upsert({
        where: { userId: user.id },
        update: {
          name: organizationName.trim(),
          address: address.trim(),
        },
        create: {
          name: organizationName.trim(),
          address: address.trim(),
          userId: user.id,
        },
      });

      return { user, organization };
    });

    return NextResponse.json(
      {
        message: "Registration completed successfully",
        user: result.user,
        organization: result.organization,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("ONBOARDING ERROR:", error);

    return NextResponse.json(
      { message: "Registration failed. Check the server terminal for details." },
      { status: 500 }
    );
  }
}
