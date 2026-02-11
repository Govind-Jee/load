// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// const HostelWelcome = () => {
//   const navigate = useNavigate();

//   const handleProceed = () => {
//   // Change this to point to your existing route
//   navigate('/hostel-booking'); 
// };

//   return (
//     <div className="min-h-screen bg-slate-50 flex flex-col items-center pt-10 px-4">
//       {/* Welcome Banner */}
//       <div className="w-full max-w-5xl bg-cyan-100 text-teal-900 py-4 px-6 rounded-md shadow-sm border border-cyan-200 flex items-center justify-center gap-2 mb-12">
//         {/* Info Icon */}
//         <svg 
//           xmlns="http://www.w3.org/2000/svg" 
//           viewBox="0 0 24 24" 
//           fill="currentColor" 
//           className="w-6 h-6 text-teal-800"
//         >
//           <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 01.67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 01-.671-1.34l.041-.022zM12 9a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
//         </svg>
//         <span className="font-bold text-lg tracking-wide">Welcome to SRM Hostel Booking</span>
//       </div>

//       {/* Proceed Button */}
//       <button
//         onClick={handleProceed}
//         className="bg-[#4A7BB0] hover:bg-[#3a628d] text-white text-lg font-medium py-3 px-10 rounded-full shadow-lg transition-all duration-200 ease-in-out transform hover:scale-105"
//       >
//         Click to Proceed
//       </button>
//     </div>
//   );
// };

// export default HostelWelcome;
import React from 'react';
import { useNavigate } from 'react-router-dom';
// 1. Import the Layout
import DashboardLayout from "@/components/layout/DashboardLayout"; 

const HostelWelcome = () => {
  const navigate = useNavigate();

  const handleProceed = () => {
    navigate('/hostel-booking'); 
  };

  return (
    // 2. Wrap your entire content inside DashboardLayout
    <DashboardLayout>
      <div className="h-full w-full bg-slate-50 flex flex-col items-center pt-10 px-4">
        {/* Welcome Banner */}
        <div className="w-full max-w-5xl bg-cyan-100 text-teal-900 py-4 px-6 rounded-md shadow-sm border border-cyan-200 flex items-center justify-center gap-2 mb-12">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="currentColor" 
            className="w-6 h-6 text-teal-800"
          >
            <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 01.67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 01-.671-1.34l.041-.022zM12 9a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
          </svg>
          <span className="font-bold text-lg tracking-wide">Welcome to SRM Hostel Booking</span>
        </div>

        {/* Proceed Button */}
        <button
          onClick={handleProceed}
          className="bg-[#4A7BB0] hover:bg-[#3a628d] text-white text-lg font-medium py-3 px-10 rounded-full shadow-lg transition-all duration-200 ease-in-out transform hover:scale-105"
        >
          Click to Proceed
        </button>
      </div>
    </DashboardLayout>
  );
};

export default HostelWelcome;