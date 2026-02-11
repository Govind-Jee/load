import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import HostelBooking from "./pages/HostelBooking";
import HostelBookingFees from "./pages/HostelBookingFees";
import HostelDetails from "./pages/HostelDetails";
import NotFound from "./pages/NotFound";
import HostelWelcome from './pages/HostelWelcome'; // Adjust path if needed

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/hostel-booking" element={<HostelBooking />} />
          <Route path="/hostel-welcome" element={<HostelWelcome />} />
          <Route path="/hostel-booking-fees" element={<HostelBookingFees />} />
          <Route path="/hostel-details" element={<HostelDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
