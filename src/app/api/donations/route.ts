
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { FoodCategory, Role } from "@prisma/client";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { message: "Please sign in first" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
      include: { organization: true },
    });

    if (!user || !user.organization) {
      return NextResponse.json(
        { message: "Complete your profile first" },
        { status: 403 }
      );
    }

    const where =
      user.role === Role.DONOR
        ? { donorId: user.organization.id }
        : { status: "AVAILABLE" as const, availableQty: { gt: 0 } };

    const donations = await prisma.foodDonation.findMany({
      where,
      include: {
        donor: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(donations);
  } catch (error) {
    console.error("GET DONATIONS ERROR:", error);

    return NextResponse.json(
      { message: "Failed to fetch donations" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { message: "Please sign in first" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
      include: { organization: true },
    });

    if (!user || user.role !== Role.DONOR || !user.organization) {
      return NextResponse.json(
        { message: "Only registered donors can add donations" },
        { status: 403 }
      );
    }

    const body = await request.json();

    const {
      foodName,
      category,
      totalQuantity,
      pickupDeadline,
      address,
    } = body;

    const validCategories = Object.values(FoodCategory);

    const quantity = Number(totalQuantity);
    const deadline = new Date(pickupDeadline);

    if (
      typeof foodName !== "string" ||
      !foodName.trim() ||
      !validCategories.includes(category) ||
      !Number.isInteger(quantity) ||
      quantity <= 0 ||
      !pickupDeadline ||
      Number.isNaN(deadline.getTime()) ||
      typeof address !== "string" ||
      !address.trim()
    ) {
      return NextResponse.json(
        { message: "Please provide valid donation details" },
        { status: 400 }
      );
    }

    const donation = await prisma.foodDonation.create({
      data: {
        foodName: foodName.trim(),
        category,
        totalQuantity: quantity,
        availableQty: quantity,
        pickupDeadline: deadline,
        address: address.trim(),
        donorId: user.organization.id,
      },
    });

    return NextResponse.json(donation, { status: 201 });
  } catch (error) {
    console.error("POST DONATION ERROR:", error);

    return NextResponse.json(
      { message: "Failed to create donation" },
      { status: 500 }
    );
  }
}
