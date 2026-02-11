import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import BookingStepper from "@/components/booking/BookingStepper";
import { feeDetails, allotmentOrder } from "@/data/mockData";
import { Building2, Download, Check } from "lucide-react";

const HostelBookingFees = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { hostelName, roomType, roomNo, floorName } = location.state || {};

  const [currentStep, setCurrentStep] = useState(1);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [showTermsError, setShowTermsError] = useState(false);
  const [fees, setFees] = useState(feeDetails);

  const totalFees = fees.filter((f) => f.checked).reduce((sum, f) => sum + f.amount, 0);

  const handleProceedToPay = () => {
    if (!agreedTerms) {
      setShowTermsError(true);
      return;
    }
    setShowTermsError(false);
    setCurrentStep(2);
  };

  if (!hostelName) {
    navigate("/hostel-booking");
    return null;
  }

  return (
    <DashboardLayout>
      <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
        <div className="bg-primary text-primary-foreground px-4 py-2 font-medium text-sm">
          Hostel Booking
        </div>

        <BookingStepper currentStep={currentStep} />

        {/* Step 1: Fee Details & Pay */}
        {currentStep === 1 && (
          <div className="px-6 pb-6">
            {/* Room Info Card */}
            <div className="border border-border rounded-md p-4 mb-4 flex items-center gap-4">
              <Building2 size={40} className="text-primary" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1 text-sm">
                <div>
                  <span className="text-muted-foreground">Hostel Name</span>
                  <p className="font-semibold">{hostelName}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Room Type</span>
                  <p className="font-semibold">{roomType}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Room No</span>
                  <p className="font-semibold">{roomNo}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Floor Name</span>
                  <p className="font-semibold">{floorName}</p>
                </div>
              </div>
            </div>

            {/* Fee Table */}
            <div className="border border-border rounded-md overflow-hidden mb-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-table-header text-table-header-foreground">
                    <th className="px-4 py-2 text-left font-medium">Optional</th>
                    <th className="px-4 py-2 text-left font-medium">Fee Details</th>
                    <th className="px-4 py-2 text-right font-medium">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map((fee, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-card" : "bg-table-stripe"}>
                      <td className="px-4 py-2">
                        <input
                          type="checkbox"
                          checked={fee.checked}
                          disabled={!fee.optional}
                          onChange={() => {
                            const newFees = [...fees];
                            newFees[i] = { ...newFees[i], checked: !newFees[i].checked };
                            setFees(newFees);
                          }}
                          className="accent-primary"
                        />
                      </td>
                      <td className="px-4 py-2">{fee.detail}</td>
                      <td className="px-4 py-2 text-right">{fee.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
                    </tr>
                  ))}
                  <tr className="bg-card font-semibold">
                    <td></td>
                    <td className="px-4 py-2 text-right text-primary">Total</td>
                    <td className="px-4 py-2 text-right text-primary">{totalFees.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Terms */}
            <div className="mb-4">
              <label className="flex items-start gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => {
                    setAgreedTerms(e.target.checked);
                    if (e.target.checked) setShowTermsError(false);
                  }}
                  className="accent-primary mt-0.5"
                />
                <span>
                  I agree with the hostel rules and regulations and payment{" "}
                  <span className="text-primary underline">Terms & Conditions</span> and{" "}
                  <span className="text-primary underline">Service Charges</span>
                </span>
              </label>
              {showTermsError && (
                <div className="mt-2 bg-destructive/10 text-destructive text-sm px-3 py-2 rounded-md">
                  Kindly accept the Terms and Conditions
                </div>
              )}
            </div>

            <div className="flex justify-center">
              <button
                onClick={handleProceedToPay}
                className="bg-primary text-primary-foreground px-8 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                <Building2 size={16} />
                Proceed to PAY
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Payment Confirmation */}
        {currentStep === 2 && (
          <div className="px-6 pb-6">
            <div className="bg-success/10 border border-success/30 rounded-md p-6 text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-success mx-auto flex items-center justify-center mb-3">
                <Check size={24} className="text-primary-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">
                a) Your room booking is successful and confirmed.
              </p>
              <p className="text-sm text-muted-foreground">
                b) Your room allotment order (Receipt) will be updated in 7 working days.
              </p>
            </div>
            <div className="flex justify-center mt-6">
              <button
                onClick={() => setCurrentStep(3)}
                className="bg-primary text-primary-foreground px-8 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
              >
                View Allotment Order
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Allotment Order */}
        {currentStep === 3 && (
          <div className="px-6 pb-6">
            <div className="text-center mb-4">
              <p className="text-sm font-semibold text-primary">SRM Hostels</p>
              <p className="text-sm font-medium text-foreground">Hostel Allotment Order - {allotmentOrder.academicYear}</p>
            </div>
            <div className="border border-border rounded-md overflow-hidden max-w-lg mx-auto">
              <table className="w-full text-sm">
                <tbody>
                  {[
                    ["Academic Year", allotmentOrder.academicYear],
                    ["Hostel Name", allotmentOrder.hostelName],
                    ["Room No", allotmentOrder.roomNo],
                    ["Allotment Date", allotmentOrder.allotmentDate],
                    ["Fee Amount", allotmentOrder.feeAmount],
                    ["Hostel Fee Pay Mode", allotmentOrder.payMode],
                  ].map(([label, value], i) => (
                    <tr key={label} className={i % 2 === 0 ? "bg-card" : "bg-table-stripe"}>
                      <td className="px-4 py-3 text-muted-foreground font-medium">{label}</td>
                      <td className="px-4 py-3 font-semibold">{value}</td>
                    </tr>
                  ))}
                  <tr className="bg-card">
                    <td className="px-4 py-3 text-muted-foreground font-medium">Hostel Admit Card</td>
                    <td className="px-4 py-3">
                      <button className="text-primary hover:underline">
                        <Download size={16} />
                      </button>
                    </td>
                  </tr>
                  <tr className="bg-table-stripe">
                    <td className="px-4 py-3 text-muted-foreground font-medium">Declaration Form</td>
                    <td className="px-4 py-3">
                      <button className="text-primary hover:underline">
                        <Download size={16} />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default HostelBookingFees;
