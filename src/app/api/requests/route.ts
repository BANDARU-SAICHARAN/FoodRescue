
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { Role, DonationStatus, RequestStatus } from "@prisma/client";
import prisma from "@/lib/prisma";

// GET: NGO's own food requests
export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { message: "Please sign in" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
      include: { organization: true },
    });

    if (!user || user.role !== Role.NGO || !user.organization) {
      return NextResponse.json(
        { message: "NGO account required" },
        { status: 403 }
      );
    }

    const requests = await prisma.foodRequest.findMany({
      where: { ngoId: user.organization.id },
      include: {
        donation: {
          include: { donor: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(requests);
  } catch (error) {
    console.error("GET REQUESTS ERROR:", error);

    return NextResponse.json(
      { message: "Failed to fetch requests" },
      { status: 500 }
    );
  }
}

// POST: Create a food request
export async function POST(request: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { message: "Please sign in" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { clerkId: userId },
      include: { organization: true },
    });

    if (!user || user.role !== Role.NGO || !user.organization) {
      return NextResponse.json(
        { message: "Only registered NGOs can request food" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const quantity = Number(body.quantity);
    const donationId = body.donationId;

    if (
      typeof donationId !== "string" ||
      !donationId.trim() ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return NextResponse.json(
        { message: "Enter a valid donation and quantity" },
        { status: 400 }
      );
    }

    const result = await prisma.$transaction(async (tx) => {
      const donation = await tx.foodDonation.findUnique({
        where: { id: donationId },
      });

      if (!donation || donation.status !== DonationStatus.AVAILABLE) {
        throw new Error("DONATION_UNAVAILABLE");
      }

      // Reserve only if enough quantity is still available.
      const updated = await tx.foodDonation.updateMany({
        where: {
          id: donationId,
          status: DonationStatus.AVAILABLE,
          availableQty: { gte: quantity },
        },
        data: {
          availableQty: { decrement: quantity },
        },
      });

      if (updated.count === 0) {
        throw new Error("INSUFFICIENT_QUANTITY");
      }

      const remaining = donation.availableQty - quantity;

      if (remaining === 0) {
        await tx.foodDonation.update({
          where: { id: donationId },
          data: { status: DonationStatus.RESERVED },
        });
      }

      const foodRequest = await tx.foodRequest.create({
        data: {
          quantity,
          donationId,
          ngoId: user.organization.id,
          status: RequestStatus.PENDING,
        },
      });

      return foodRequest;
    });

    return NextResponse.json(
      {
        message: "Food request submitted successfully",
        request: result,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE REQUEST ERROR:", error);

    if (
      error instanceof Error &&
      error.message === "DONATION_UNAVAILABLE"
    ) {
      return NextResponse.json(
        { message: "This donation is no longer available" },
        { status: 409 }
      );
    }

    if (
      error instanceof Error &&
      error.message === "INSUFFICIENT_QUANTITY"
    ) {
      return NextResponse.json(
        { message: "Not enough food quantity is available" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "Failed to submit food request" },
      { status: 500 }
    );
  }
}
