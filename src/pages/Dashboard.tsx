import DashboardLayout from "@/components/layout/DashboardLayout";
import { studentProfile } from "@/data/mockData";
import { User } from "lucide-react";

const Dashboard = () => {
  const profileFields = [
    { label: "Student Name", value: studentProfile.name },
    { label: "Student ID", value: studentProfile.studentId },
    { label: "Register No.", value: studentProfile.registerNo },
    { label: "Email ID", value: studentProfile.emailId },
    { label: "Institution", value: studentProfile.institution },
    { label: "Program", value: studentProfile.program },
  ];

  return (
    <DashboardLayout>
      <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
        <div className="bg-primary text-primary-foreground px-4 py-2 font-medium text-sm flex items-center gap-2">
          <User size={16} />
          Student Profile
        </div>
        <div className="flex flex-col md:flex-row">
          <div className="flex-1">
            <table className="w-full">
              <tbody>
                {profileFields.map((field, i) => (
                  <tr key={field.label} className={i % 2 === 0 ? "bg-card" : "bg-table-stripe"}>
                    <td className="px-4 py-3 text-sm text-muted-foreground font-medium w-40">
                      {field.label}
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-foreground">
                      {field.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-start justify-center p-8">
            <div className="w-28 h-28 rounded-full bg-muted flex items-center justify-center">
              <User size={48} className="text-muted-foreground" />
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
