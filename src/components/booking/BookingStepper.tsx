import { Check } from "lucide-react";

interface BookingStepperProps {
  currentStep: number;
}

const steps = ["Select Room & Pay", "Payment Confirmation", "Allotment Order"];

const BookingStepper = ({ currentStep }: BookingStepperProps) => {
  return (
    <div className="flex items-center justify-center py-6 px-4">
      {steps.map((step, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const isDone = stepNum < currentStep;

        return (
          <div key={step} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  isDone
                    ? "bg-stepper-done text-primary-foreground"
                    : isActive
                    ? "bg-stepper-active text-primary-foreground"
                    : "bg-stepper-inactive text-card"
                }`}
              >
                {isDone ? <Check size={16} /> : stepNum}
              </div>
              <span
                className={`text-xs mt-1 whitespace-nowrap ${
                  isActive ? "text-primary font-medium" : "text-muted-foreground"
                }`}
              >
                {step}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-20 sm:w-32 h-0.5 mx-2 mt-[-16px] ${
                  isDone ? "bg-stepper-done" : "bg-stepper-inactive"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default BookingStepper;
