import React from "react";

const Step1 = React.lazy(() => import("./steps/Step1"));
const Step2 = React.lazy(() => import("./steps/Step2"));
const Step3 = React.lazy(() => import("./steps/Step3"));
/**
 * @param {{formik: object, isTransitioning: boolean, step: number, isLoading: boolean}} param0
 * @returns
 */
function StepContent({ formik, isTransitioning, step, isLoading }) {
  return (
    <div>
      <div
        className="key-step-container animate-pop-out relative"
        style={{ minHeight: "340px" }}
      >
        <div
          className={`transition-opacity duration-200 ${
            isTransitioning ? "opacity-0" : "opacity-100"
          }`}
        >
          <React.Suspense fallback="loading">
            {
              {
                1: <Step1 formik={formik} />,
                2: <Step2 formik={formik} />,
                3: <Step3 formik={formik} />,
              }[step || 1]
            }
          </React.Suspense>
        </div>

        {/* Loading overlay – only shown during transitions */}
        {isTransitioning && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[2px] rounded-2xl animate-fade-in">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
              <span className="text-xs font-medium text-gray-500 font-['Inter']">
                Loading...
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default StepContent;
