import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { transactionLog, bookingDetails, allotmentOrder } from "@/data/mockData";
import { Building2 } from "lucide-react";

type TabType = "transactions" | "bookings" | "cancellation";

const HostelDetails = () => {
  const [activeTab, setActiveTab] = useState<TabType>("transactions");

  const tabs: { id: TabType; label: string }[] = [
    { id: "transactions", label: "Payment Transaction Log" },
    { id: "bookings", label: "Hostel Booking Details" },
    { id: "cancellation", label: "Hostel Cancellation" },
  ];

  return (
    <DashboardLayout>
      <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-primary text-primary-foreground px-4 py-2 font-medium text-sm">
          Hostel Details
        </div>

        <div className="p-6">
          {/* Payment Transaction Log */}
          {activeTab === "transactions" && (
            <div className="border border-border rounded-md overflow-x-auto">
              <table className="w-full text-sm min-w-[700px]">
                <thead>
                  <tr className="bg-table-header text-table-header-foreground">
                    <th className="px-3 py-2 text-left font-medium">Verify</th>
                    <th className="px-3 py-2 text-left font-medium">Student Id</th>
                    <th className="px-3 py-2 text-left font-medium">SRM Transaction Id</th>
                    <th className="px-3 py-2 text-left font-medium">Bank Transaction Id</th>
                    <th className="px-3 py-2 text-left font-medium">Total Payment Amount</th>
                    <th className="px-3 py-2 text-left font-medium">Payment Status</th>
                    <th className="px-3 py-2 text-left font-medium">Transaction Date</th>
                    <th className="px-3 py-2 text-left font-medium">Payment Gateway</th>
                  </tr>
                </thead>
                <tbody>
                  {transactionLog.map((tx, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-card" : "bg-table-stripe"}>
                      <td className="px-3 py-2">
                        {tx.status.includes("Initialized") ? (
                          <button className="bg-warning text-warning-foreground text-xs px-3 py-1 rounded font-medium">
                            Verify
                          </button>
                        ) : (
                          <span className="text-muted-foreground text-xs">-</span>
                        )}
                      </td>
                      <td className="px-3 py-2">{tx.studentId}</td>
                      <td className="px-3 py-2 font-mono text-xs">{tx.srmTransId}</td>
                      <td className="px-3 py-2">{tx.bankTransId}</td>
                      <td className="px-3 py-2">{tx.totalAmount.toLocaleString("en-IN")}</td>
                      <td className="px-3 py-2">
                        <span
                          className={`text-xs px-2 py-0.5 rounded ${
                            tx.status.includes("Failed")
                              ? "bg-destructive/10 text-destructive"
                              : "bg-warning/10 text-warning"
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-xs">{tx.date}</td>
                      <td className="px-3 py-2">{tx.gateway}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Hostel Booking Details */}
          {activeTab === "bookings" && (
            <div className="border border-border rounded-md overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-table-header text-table-header-foreground">
                    <th className="px-4 py-2 text-left font-medium">Hostel Name</th>
                    <th className="px-4 py-2 text-left font-medium">Room No.</th>
                    <th className="px-4 py-2 text-left font-medium">Allocated Date</th>
                    <th className="px-4 py-2 text-left font-medium">Academic Year</th>
                  </tr>
                </thead>
                <tbody>
                  {bookingDetails.map((bd, i) => (
                    <tr key={i} className="bg-card">
                      <td className="px-4 py-3">{bd.hostelName}</td>
                      <td className="px-4 py-3">{bd.roomNo}</td>
                      <td className="px-4 py-3">{bd.allocatedDate}</td>
                      <td className="px-4 py-3">{bd.academicYear}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Hostel Cancellation */}
          {activeTab === "cancellation" && (
            <div>
              <div className="border border-border rounded-md p-4 mb-6">
                <div className="flex items-center gap-4">
                  <Building2 size={40} className="text-primary" />
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1 text-sm">
                    <div>
                      <span className="text-muted-foreground">Hostel</span>
                      <p className="font-semibold">{allotmentOrder.hostelName}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Room No</span>
                      <p className="font-semibold">{allotmentOrder.roomNo}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Room Type</span>
                      <p className="font-semibold">Single (Attached Non AC)</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Fee Amount</span>
                      <p className="font-semibold">{allotmentOrder.feeAmount}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-warning/10 border border-warning/30 rounded-md p-4 mb-6 space-y-2 text-sm">
                <p className="font-semibold text-foreground">Cancellation Conditions:</p>
                <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                  <li>Cancellation fee of Rs.5000/- will be deducted if a student wishes to cancel a booked room.</li>
                  <li>Hostel refund will be entertained only for students who rebook another room. Otherwise refund will not be entertained.</li>
                  <li>After cancellation, one should submit the filled refund form available at the hostel office. After deducting the cancellation fee of Rs.5000/-, the balance amount will be refunded within 2 weeks of time.</li>
                </ol>
              </div>

              <div className="flex justify-center">
                <button className="bg-destructive text-destructive-foreground px-6 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
                  Cancel Hostel Room
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HostelDetails;
