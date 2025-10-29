import Booking from "../model/booking.model.js";

// ✅ GET all bookings
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ POST create a new booking
export const createBooking = async (req, res) => {
  try {
    const { name, email, event } = req.body;

    if (!name || !email || !event) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const newBooking = await Booking.create({ name, email, event });
    res.status(201).json({ success: true, message: "Booking created successfully", data: newBooking });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error creating booking", error: error.message });
  }
};

// ✅ GET booking by ID
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    res.status(200).json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching booking" });
  }
};

// ✅ PUT update booking
export const updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    res.status(200).json({ success: true, message: "Booking updated successfully", data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error updating booking" });
  }
};

// ✅ DELETE booking
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    res.status(200).json({ success: true, message: "Booking cancelled successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error deleting booking" });
  }
};
