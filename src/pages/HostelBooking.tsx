import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import BookingStepper from "@/components/booking/BookingStepper";
import { hostelOptions, roomTypeOptions, availableRooms } from "@/data/mockData";

const HostelBooking = () => {
  const navigate = useNavigate();
  const [selectedHostel, setSelectedHostel] = useState("");
  const [selectedRoomType, setSelectedRoomType] = useState("");
  const [selectedRoom, setSelectedRoom] = useState("");
  const [showRooms, setShowRooms] = useState(false);

  const handleGo = () => {
    if (selectedHostel && selectedRoomType) {
      setShowRooms(true);
      setSelectedRoom("");
    }
  };

  const handleNext = () => {
    const roomData = availableRooms.find((r) => r.roomNo === selectedRoom);
    if (roomData) {
      navigate("/hostel-booking-fees", {
        state: {
          hostelName: selectedHostel,
          roomType: selectedRoomType,
          roomNo: roomData.roomNo,
          floorName: roomData.floorName,
        },
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
        <div className="bg-primary text-primary-foreground px-4 py-2 font-medium text-sm">
          Hostel Booking
        </div>

        <BookingStepper currentStep={1} />

        <div className="px-6 pb-6">
          {/* Hostel & Room Type Selection */}
          <div className="flex flex-col sm:flex-row gap-4 items-end mb-6">
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground mb-1 block">
                Hostel Name<span className="text-destructive">*</span>
              </label>
              <select
                value={selectedHostel}
                onChange={(e) => {
                  setSelectedHostel(e.target.value);
                  setSelectedRoomType("");
                  setShowRooms(false);
                }}
                className="w-full border border-input rounded-md px-3 py-2 text-sm bg-card"
              >
                <option value="">Select Hostel Name</option>
                {hostelOptions.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-foreground mb-1 block">
                Room Type<span className="text-destructive">*</span>
              </label>
              <select
                value={selectedRoomType}
                onChange={(e) => {
                  setSelectedRoomType(e.target.value);
                  setShowRooms(false);
                }}
                className="w-full border border-input rounded-md px-3 py-2 text-sm bg-card"
                disabled={!selectedHostel}
              >
                <option value="">Select Room Type</option>
                {selectedHostel &&
                  roomTypeOptions[selectedHostel]?.map((rt) => (
                    <option key={rt} value={rt}>{rt}</option>
                  ))}
              </select>
            </div>
            <button
              onClick={handleGo}
              disabled={!selectedHostel || !selectedRoomType}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-md text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              Go
            </button>
          </div>

          {/* Available Rooms Table */}
          {showRooms && (
            <div className="mb-6">
              <p className="text-xs text-warning mb-3">* Room booking is in process by other student</p>
              <div className="border border-border rounded-md overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-table-header text-table-header-foreground">
                      <th className="px-4 py-2 text-left font-medium">Select Room</th>
                      <th className="px-4 py-2 text-left font-medium">Room No</th>
                      <th className="px-4 py-2 text-left font-medium">Floor Name</th>
                      <th className="px-4 py-2 text-left font-medium">Max.Occ</th>
                      <th className="px-4 py-2 text-left font-medium">No.Of Vacancy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {availableRooms.map((room, i) => (
                      <tr key={room.roomNo} className={i % 2 === 0 ? "bg-card" : "bg-table-stripe"}>
                        <td className="px-4 py-2">
                          <input
                            type="radio"
                            name="room"
                            value={room.roomNo}
                            checked={selectedRoom === room.roomNo}
                            onChange={(e) => setSelectedRoom(e.target.value)}
                            className="accent-primary"
                          />
                        </td>
                        <td className="px-4 py-2">{room.roomNo}</td>
                        <td className="px-4 py-2">{room.floorName}</td>
                        <td className="px-4 py-2">{room.maxOcc}</td>
                        <td className="px-4 py-2">{room.vacancy}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex justify-center mt-4">
                <button
                  onClick={handleNext}
                  disabled={!selectedRoom}
                  className="bg-primary text-primary-foreground px-8 py-2 rounded-md text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HostelBooking;
