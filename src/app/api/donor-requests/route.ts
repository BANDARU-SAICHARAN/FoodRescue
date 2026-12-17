
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { Role, RequestStatus, DonationStatus } from "@prisma/client";
import prisma from "@/lib/prisma";

// Get requests received by the logged-in donor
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

    if (!user || user.role !== Role.DONOR || !user.organization) {
      return NextResponse.json(
        { message: "Donor account required" },
        { status: 403 }
      );
    }

    const requests = await prisma.foodRequest.findMany({
      where: {
        donation: {
          donorId: user.organization.id,
        },
      },
      include: {
        donation: true,
        ngo: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(requests);
  } catch (error) {
    console.error("DONOR REQUEST GET ERROR:", error);

    return NextResponse.json(
      { message: "Failed to fetch incoming requests" },
      { status: 500 }
    );
  }
}

// Approve, reject or complete a request
export async function PATCH(request: Request) {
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

    if (!user || user.role !== Role.DONOR || !user.organization) {
      return NextResponse.json(
        { message: "Donor account required" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { requestId, action } = body;

    if (
      typeof requestId !== "string" ||
      !["APPROVE", "REJECT", "COMPLETE"].includes(action)
    ) {
      return NextResponse.json(
        { message: "Invalid request details" },
        { status: 400 }
      );
    }

    const result = await prisma.$transaction(async (tx) => {
      const foodRequest = await tx.foodRequest.findFirst({
        where: {
          id: requestId,
          donation: {
            donorId: user.organization!.id,
          },
        },
        include: {
          donation: true,
        },
      });

      if (!foodRequest) {
        throw new Error("REQUEST_NOT_FOUND");
      }

      if (action === "APPROVE") {
        if (foodRequest.status !== RequestStatus.PENDING) {
          throw new Error("INVALID_STATUS");
        }

        await tx.foodRequest.update({
          where: { id: requestId },
          data: { status: RequestStatus.APPROVED },
        });
      }

      if (action === "REJECT") {
        if (foodRequest.status !== RequestStatus.PENDING) {
          throw new Error("INVALID_STATUS");
        }

        const updated = await tx.foodRequest.updateMany({
          where: {
            id: requestId,
            status: RequestStatus.PENDING,
          },
          data: {
            status: RequestStatus.REJECTED,
          },
        });

        if (updated.count === 0) {
          throw new Error("INVALID_STATUS");
        }

        const newAvailableQty =
          foodRequest.donation.availableQty + foodRequest.quantity;

        const nextDonationStatus =
          foodRequest.donation.pickupDeadline > new Date() &&
          newAvailableQty > 0
            ? DonationStatus.AVAILABLE
            : DonationStatus.EXPIRED;

        await tx.foodDonation.update({
          where: { id: foodRequest.donationId },
          data: {
            availableQty: { increment: foodRequest.quantity },
            status: nextDonationStatus,
          },
        });
      }

      if (action === "COMPLETE") {
        if (foodRequest.status !== RequestStatus.APPROVED) {
          throw new Error("INVALID_STATUS");
        }

        await tx.foodRequest.update({
          where: { id: requestId },
          data: { status: RequestStatus.COMPLETED },
        });
      }

      return { message: `Request ${action.toLowerCase()}d successfully` };
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("DONOR REQUEST UPDATE ERROR:", error);

    if (error instanceof Error && error.message === "REQUEST_NOT_FOUND") {
      return NextResponse.json(
        { message: "Request not found or does not belong to you" },
        { status: 404 }
      );
    }

    if (error instanceof Error && error.message === "INVALID_STATUS") {
      return NextResponse.json(
        { message: "This request cannot be updated in its current status" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "Failed to update request" },
      { status: 500 }
    );
  }
}
