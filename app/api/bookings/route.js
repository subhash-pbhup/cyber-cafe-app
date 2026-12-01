import { NextResponse } from "next/server";
import { connectMongoDB } from "@/lib/mongodb";
import Booking from "@/models/Booking";

const toMinutes = (timeStr) => {
  if (!timeStr || typeof timeStr !== "string") return 0;
  const [h, m] = timeStr.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
};

const getSlotRange = (startStr, endStr) => {
  const start = toMinutes(startStr);
  let end = toMinutes(endStr);
  if (end <= start) end += 24 * 60;
  return { start, end };
};

const isTimeOverlapping = (s1, e1, s2, e2) => {
  const slotA = getSlotRange(s1, e1);
  const slotB = getSlotRange(s2, e2);
  return slotA.start < slotB.end && slotA.end > slotB.start;
};

export async function GET(request) {
  try {
    await connectMongoDB();
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");

    const filter = {};
    if (date) filter.date = date;

    const bookings = await Booking.find(filter).sort({ createdAt: -1, _id: -1 });

    const CANCEL_GRACE_MINUTES =
      Number(
        process.env.CANCEL_GRACE_MINUTES ||
        process.env.NEXT_PUBLIC_CANCEL_GRACE_MINUTES
      ) || 10;
    const now = new Date();

    for (const b of bookings) {
      if (
        b.bookingType === "ONLINE" &&
        b.status === "PENDING" &&
        b.date &&
        b.startTime
      ) {
        const [year, month, day] = b.date.split("-").map(Number);
        const [hours, mins] = b.startTime.split(":").map(Number);

        if ([year, month, day, hours, mins].some(Number.isNaN)) continue;

        const bStartDateTime = new Date(year, month - 1, day, hours, mins, 0);
        const graceTime = new Date(
          bStartDateTime.getTime() + CANCEL_GRACE_MINUTES * 60000
        );

        if (now > graceTime) {
          await Booking.findByIdAndUpdate(b._id, { status: "CANCELLED" });
          b.status = "CANCELLED";
        }
      }
    }

    return NextResponse.json(bookings);
  } catch (error) {
    console.error("GET /api/bookings error:", error);
    return NextResponse.json(
      { message: "Error fetching bookings" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    await connectMongoDB();
    const {
      computerId,
      computerName,
      customerName,
      customerPhone,
      idNumber,
      date,
      startTime,
      endTime,
      status,
      bookingType,
      amount,
    } = await request.json();

    if (!computerId || !date || !startTime || !endTime) {
      return NextResponse.json(
        { message: "Computer, date, start time, and end time are required." },
        { status: 400 }
      );
    }

    // 1. Check if the specific computer is already booked for this time slot
    const existingBookings = await Booking.find({
      computerId,
      date,
      status: { $in: ["CONFIRMED", "PENDING"] },
    });

    const isOverlapping = existingBookings.some((booking) =>
      isTimeOverlapping(startTime, endTime, booking.startTime, booking.endTime)
    );

    if (isOverlapping) {
      return NextResponse.json(
        { message: "Slot not available for this system" },
        { status: 400 }
      );
    }

    // 2. Check if the same customer already has an active booking at this time slot on ANY other computer
    if (customerPhone) {
      const customerExistingBookings = await Booking.find({
        customerPhone,
        date,
        status: { $in: ["CONFIRMED", "PENDING"] },
      });

      const isCustomerOverlapping = customerExistingBookings.some((booking) =>
        isTimeOverlapping(startTime, endTime, booking.startTime, booking.endTime)
      );

      if (isCustomerOverlapping) {
        return NextResponse.json(
          {
            message:
              "Duplicate Booking Error: You already have an active booking on another system during this time slot.",
          },
          { status: 400 }
        );
      }
    }

    const newBooking = await Booking.create({
      computerId,
      computerName,
      customerName,
      customerPhone,
      idNumber,
      date,
      startTime,
      endTime,
      status: status || "CONFIRMED",
      bookingType: bookingType || "OFFLINE",
      amount: amount || 0,
    });

    return NextResponse.json(
      { message: "Booking successful", newBooking },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/bookings error:", error);
    return NextResponse.json(
      { message: "Error making booking" },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    await connectMongoDB();
    const {
      id,
      status,
      endTime,
      startTime,
      customerName,
      customerPhone,
      idNumber,
      action,
    } = await request.json();

    if (!id) {
      return NextResponse.json(
        { message: "Booking ID is required" },
        { status: 400 }
      );
    }

    const existingBooking = await Booking.findById(id);
    if (!existingBooking) {
      return NextResponse.json(
        { message: "Booking not found" },
        { status: 404 }
      );
    }

    // 1. Start Session
    if (action === "START_SESSION") {
      const updatedBooking = await Booking.findByIdAndUpdate(
        id,
        {
          status: "CONFIRMED",
          ...(startTime ? { startTime } : {}),
          ...(endTime ? { endTime } : {}),
        },
        { new: true }
      );
      return NextResponse.json(
        { message: "Session Started", updatedBooking },
        { status: 200 }
      );
    }

    // 2. Complete Session (with actual endTime)
    if (action === "COMPLETE_SESSION" || status === "COMPLETED") {
      const updateData = { status: "COMPLETED" };
      if (endTime) updateData.endTime = endTime;

      const updatedBooking = await Booking.findByIdAndUpdate(id, updateData, {
        new: true,
      });
      return NextResponse.json(
        { message: "Session Completed", updatedBooking },
        { status: 200 }
      );
    }

    // 3. Edit Customer Details
    if (customerName !== undefined) {
      const updatedBooking = await Booking.findByIdAndUpdate(
        id,
        { customerName, customerPhone, idNumber },
        { new: true }
      );
      return NextResponse.json(
        { message: "Details updated", updatedBooking },
        { status: 200 }
      );
    }

    // 4. Extend / Adjust End Time
    if (endTime) {
      const otherBookings = await Booking.find({
        computerId: existingBooking.computerId,
        date: existingBooking.date,
        status: { $in: ["CONFIRMED", "PENDING"] },
        _id: { $ne: id },
      });

      const hasConflict = otherBookings.some((b) =>
        isTimeOverlapping(
          existingBooking.startTime,
          endTime,
          b.startTime,
          b.endTime
        )
      );

      if (hasConflict) {
        return NextResponse.json(
          { message: "Aage ka time book hai. Extend nahi kar sakte." },
          { status: 400 }
        );
      }

      const updatedBooking = await Booking.findByIdAndUpdate(
        id,
        { endTime },
        { new: true }
      );
      return NextResponse.json(
        { message: "Time extended", updatedBooking },
        { status: 200 }
      );
    }

    // 5. General Status Update (e.g. CANCELLED)
    const updatedBooking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    return NextResponse.json(
      { message: "Booking updated", updatedBooking },
      { status: 200 }
    );
  } catch (error) {
    console.error("PATCH /api/bookings error:", error);
    return NextResponse.json(
      { message: "Error updating booking" },
      { status: 500 }
    );
  }
}