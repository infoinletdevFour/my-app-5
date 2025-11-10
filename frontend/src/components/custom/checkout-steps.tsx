
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Step {
  id: number;
  name: string;
  label: string;
  description: string;
}

interface CheckoutStepsProps {
  checkout?: any;
  className?: string;
  onStepClick?: (stepId: number) => void;
  onNext?: (currentStep: number) => void;
  onPrevious?: (currentStep: number) => void;
  onComplete?: () => void;
}

export default function CheckoutSteps({ checkout, className, onStepClick, onNext, onPrevious, onComplete }: CheckoutStepsProps) {
  const stepsData = checkout || {};

  const steps = checkout?.steps || ([] as any[]) as Step[];
  const initialCurrentStep = checkout?.currentStep || '';
  const initialCompletedSteps = checkout?.completedSteps || ([] as any[]);

  const [currentStep, setCurrentStep] = useState(initialCurrentStep);
  const [completedSteps, setCompletedSteps] = useState<number[]>(initialCompletedSteps);

  const nextButton = checkout?.nextButton || '';
  const previousButton = checkout?.previousButton || '';
  const completeButton = checkout?.completeButton || '';

  // Event handlers
  const handleStepClick = (stepId: number) => {
    console.log(`Step clicked: ${stepId}`);
    const step = steps.find(s => s.id === stepId);
    if (step) {
      if (completedSteps.includes(stepId) || stepId <= currentStep) {
        setCurrentStep(stepId);
        if (onStepClick) {
          onStepClick(stepId);
        } else {
          alert(`Navigating to step: ${step.label}`);
        }
      } else {
        alert(`Please complete previous steps first`);
      }
    }
  };

  const handleNext = () => {
    console.log(`Next from step: ${currentStep}`);
    if (currentStep < steps.length) {
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps([...completedSteps, currentStep]);
      }
      setCurrentStep(currentStep + 1);
      if (onNext) {
        onNext(currentStep);
      } else {
        alert(`Proceeding to step ${currentStep + 1}`);
      }
    }
  };

  const handlePrevious = () => {
    console.log(`Previous from step: ${currentStep}`);
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      if (onPrevious) {
        onPrevious(currentStep);
      } else {
        alert(`Going back to step ${currentStep - 1}`);
      }
    }
  };

  const handleComplete = () => {
    console.log('Complete order clicked');
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }
    if (onComplete) {
      onComplete();
    } else {
      alert('Order completed successfully!\n\nThank you for your purchase.');
    }
  };

  const getStepStatus = (stepId: number) => {
    if (completedSteps.includes(stepId)) return 'completed';
    if (stepId === currentStep) return 'current';
    return 'upcoming';
  };

  const getProgressPercentage = () => {
    return ((completedSteps.length) / steps.length) * 100;
  };

  return (
    <div className={cn("w-full", className)}>
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-500"
            style={{ width: `${getProgressPercentage()}%` }}
          />
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Step {currentStep} of {steps.length}
        </p>
      </div>

      {/* Steps */}
      <nav aria-label="Progress" className="mb-8">
        <ol className="flex items-center justify-between">
          {steps.map((step, index) => {
            const status = getStepStatus(step.id);
            const isClickable = status === 'completed' || step.id <= currentStep;

            return (
              <li key={step.id} className="relative flex-1">
                <div className="flex items-center">
                  <button
                    onClick={() => isClickable && handleStepClick(step.id)}
                    disabled={!isClickable}
                    className={cn(
                      "relative flex flex-col items-center group",
                      isClickable && "cursor-pointer hover:opacity-80 transition-opacity",
                      !isClickable && "cursor-not-allowed opacity-50"
                    )}
                  >
                    {/* Step Circle */}
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-all",
                        status === 'completed' && "bg-blue-600 border-blue-600 text-white dark:bg-blue-500 dark:border-blue-500",
                        status === 'current' && "bg-white border-blue-600 text-blue-600 dark:bg-gray-800 dark:border-blue-500 dark:text-blue-500",
                        status === 'upcoming' && "bg-white border-gray-300 text-gray-500 dark:bg-gray-800 dark:border-gray-600"
                      )}
                    >
                      {status === 'completed' ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        <span>{step.id}</span>
                      )}
                    </div>

                    {/* Step Label */}
                    <div className="mt-2 text-center">
                      <p
                        className={cn(
                          "text-sm font-medium",
                          status === 'current' && "text-blue-600 dark:text-blue-500",
                          status === 'completed' && "text-gray-900 dark:text-white",
                          status === 'upcoming' && "text-gray-500 dark:text-gray-400"
                        )}
                      >
                        {step.label}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 hidden sm:block">
                        {step.description}
                      </p>
                    </div>
                  </button>

                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="hidden sm:block flex-1 h-0.5 mx-4 -mt-12">
                      <div
                        className={cn(
                          "h-full transition-all",
                          completedSteps.includes(step.id) ? "bg-blue-600 dark:bg-blue-500" : "bg-gray-300 dark:bg-gray-600"
                        )}
                      />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className="dark:border-gray-600"
        >
          {previousButton}
        </Button>

        {currentStep === steps.length ? (
          <Button
            onClick={handleComplete}
            className="bg-green-600 hover:bg-green-700"
          >
            {completeButton}
          </Button>
        ) : (
          <Button
            onClick={handleNext}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {nextButton}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}
    