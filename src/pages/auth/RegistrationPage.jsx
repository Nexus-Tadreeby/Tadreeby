import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Formik } from "formik";
import { Footer } from "../../layout/Footer";
import { Navbar } from "../../layout/Navbar";
import Loader from "../Loader";
import { Button } from "../../components/common/Button";
import {
  ArrowLeft,
  ArrowRight,
  LoadingSpinner,
  SuccessIcon,
} from "../../components/common/Icons";
import { authAPI } from "../../services/api";
import {
  registrationSchema,
  registrationInitialState,
} from "../../schema/registration";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import RegestrationHeader from "../../components/register/RegestrationHeader";
import StepContent from "../../components/register/StepContent";

const TITLES = [
  "Create Your Platform Account",
  "Your Academic Path",
  "Verify & Confirm",
];
const SUBTITLES = [
  "Step 1 of 3 — Basic Information",
  "Step 2 of 3 — University & Specialization",
  "Step 3 of 3 — Review & Submit",
];
const steps = ["Basic Info", "Academic", "Verification"];

// Helper to build FormData for registration
const buildRegistrationFormData = (values) => {
  const formData = new FormData();

  formData.append("firstName", values.firstName.trim());
  formData.append("lastName", values.lastName.trim());
  formData.append("personalID", Number(values.nationalId));
  formData.append("studentNumber", Number(values.studentNumber));
  formData.append("phone", values.phone || "");
  formData.append("email", values.email.trim().toLowerCase());
  formData.append("password", values.password);
  formData.append("confirmPassword", values.confirmPassword);
  formData.append("universityId", Number(values.universityID));
  formData.append("majorId", Number(values.specialization));

  if (values.verificationFile) {
    formData.append("verificationDocument", values.verificationFile);
  }
  return formData;
};

// Formik validate adapter for Zod schema
const validateForm = (values) => {
  try {
    registrationSchema.parse(values);
    return {};
  } catch (err) {
    const errors = {};
    err.issues.forEach((issue) => {
      const field = issue.path[0];
      if (field) {
        errors[field] = issue.message;
      }
    });
    return errors;
  }
};

function SuccessScreen({ data, onReset }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-lg p-10 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <SuccessIcon />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2 font-['Inter']">
          Registration Complete!
        </h2>
        <p className="text-gray-500 text-sm font-['Inter']">
          Welcome to Tadreeby, {data.firstName}! Your account has been created
          successfully.
        </p>
        <button
          onClick={onReset}
          className="mt-6 text-blue-600 text-sm underline font-['Inter']"
        >
          Start over
        </button>
      </div>
    </div>
  );
}

const STEP_FIELDS = {
  1: [
    "firstName",
    "lastName",
    "email",
    "phone",
    "password",
    "confirmPassword",
    "nationalId",
  ],
  2: ["studentNumber", "universityID", "specialization"],
  3: ["agreed"],
};

const getInitialStep = () => {
  if (typeof window === "undefined") return 1;
  const s = new URLSearchParams(window.location.search).get("step");
  const n = s ? parseInt(s, 10) : 1;
  return n >= 1 && n <= 3 ? n : 1;
};

export function RegistrationPage() {
  const navigate = useNavigate();
  const [, setSearchParams] = useSearchParams();
  const { login } = useAuth();
  const { showToast } = useToast();
  const [step, setStep] = useState(getInitialStep);
  const [submitted, setSubmitted] = useState(false);
  const [submittedFirstName, setSubmittedFirstName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [step1Ready, setStep1Ready] = useState(false);
  const [step2Ready, setStep2Ready] = useState(false);
  const formikRef = useRef(null);

  const updateUrlStep = useCallback(
    (nextStep) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set("step", String(nextStep));
        return next;
      });
    },
    [setSearchParams],
  );

  // Warn before leaving with unsaved changes
  useEffect(() => {
    const onBeforeUnload = (e) => {
      const dirty = formikRef.current && formikRef.current.dirty;
      if (dirty) {
        e.preventDefault();
        e.returnValue = "";
        return "";
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, []);

  // Prevent skipping steps via URL manipulation: ensure every previous step
  // passes Zod validation before allowing the current step to render.
  useEffect(() => {
    const f = formikRef.current;
    if (!f) return;

    for (let s = 1; s < step; s++) {
      const fields = STEP_FIELDS[s] || [];
      const partialSchema = registrationSchema.pick(
        Object.fromEntries(fields.map((fd) => [fd, true])),
      );
      try {
        partialSchema.parse(f.values);
      } catch {
        setStep(s);
        updateUrlStep(s);
        setError("Please complete the previous steps first.");
        return;
      }
    }
  }, [step, updateUrlStep]);

  const handleReset = () => {
    setSubmitted(false);
    setError(null);
    setSubmittedFirstName("");
    setStep(1);
    updateUrlStep(1);
    if (formikRef.current) {
      formikRef.current.resetForm();
    }
  };

  const waitForMinimumLoaderDuration = (startedAt) => {
    const elapsed = Date.now() - startedAt;
    const remaining = 9000 - elapsed;

    if (remaining > 0) {
      return new Promise((resolve) => setTimeout(resolve, remaining));
    }

    return Promise.resolve();
  };

  const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
    const startedAt = Date.now();
    setError(null);
    setIsLoading(true);

    try {
      if (!values.verificationFile) {
        setFieldError(
          "verificationFile",
          "Please upload a verification document",
        );
      }
      if (!values.agreed) {
        setFieldError(
          "agreed",
          "Please agree to the Terms of Service and Privacy Policy.",
        );
      }

      if (!values.verificationFile || !values.agreed) {
        setSubmitting(false);
        setIsLoading(false);
        setError("Please fix all validation errors before submitting.");
        return;
      }

      const formData = buildRegistrationFormData(values);

      const response = await authAPI.registerStudent(formData);

      await waitForMinimumLoaderDuration(startedAt);

      const userData = response.user ?? {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        role: "STUDENT",
      };

      login(userData, response.accessToken, response.refreshToken);
      showToast(
        `Registration complete! Welcome to Tadreeby, ${userData.firstName}.`,
        "success",
      );

      if (response.sessionId) {
        localStorage.setItem("sessionId", response.sessionId);
      }

      setSubmittedFirstName(values.firstName);
      setSubmitted(true);
      navigate("/student/profile", {
        replace: true,
        state: {
          registrationSuccess: true,
          message: "Your account is pending.",
        },
      });
    } catch (err) {
      setIsLoading(false);
      setSubmitting(false);

      let errorMessage = "Registration failed. Please try again.";
      let fieldErrors = {};

      if (err.data) {
        if (err.data.fields && Array.isArray(err.data.fields)) {
          err.data.fields.forEach(({ field, message }) => {
            if (!fieldErrors[field]) {
              fieldErrors[field] = [];
            }
            fieldErrors[field].push(message);
          });

          const errorMessages = Object.entries(fieldErrors)
            .map(([field, messages]) => `${field}: ${messages.join("; ")}`)
            .join(". ");

          errorMessage = `Validation failed: ${errorMessages}`;

          const fieldMapping = {
            personalID: "nationalId",
            universityId: "universityID",
            confirmPassword: "confirmPassword",
            studentNumber: "studentNumber",
          };

          const formErrors = {};
          Object.entries(fieldErrors).forEach(([field, messages]) => {
            const mappedField = fieldMapping[field] || field;
            formErrors[mappedField] = messages.join(" ");
          });

          Object.entries(formErrors).forEach(([field, message]) => {
            setFieldError(field, message);
          });
        } else if (err.data.message) {
          errorMessage = err.data.message;
        } else {
          errorMessage = JSON.stringify(err.data);
        }
      }

      setError(errorMessage);
      showToast(errorMessage, "error");
    } finally {
      setIsLoading(false);
      setSubmitting(false);
    }
  };

  const handleNext = () => {
    const f = formikRef.current;
    if (!f) return;

    const fields = STEP_FIELDS[step] || [];
    const partialSchema = registrationSchema.pick(
      Object.fromEntries(fields.map((fd) => [fd, true])),
    );

    let stepValid = true;

    try {
      partialSchema.parse(f.values);
    } catch (err) {
      stepValid = false;
      err.issues.forEach((issue) => {
        const field = issue.path[0];
        if (field) {
          f.setFieldError(field, issue.message);
        }
      });
    }

    if (step === 1 && !step1Ready) {
      setError("Please verify your email and National ID before continuing.");
      return;
    }
    if (step === 2 && !step2Ready) {
      setError(
        "Please select a university and specialization, and verify your student number before continuing.",
      );
      return;
    }

    if (step === 3) {
      if (!f.values.verificationFile) {
        f.setFieldError(
          "verificationFile",
          "Please upload a verification document",
        );
        stepValid = false;
      }
      if (!f.values.agreed) {
        f.setFieldError(
          "agreed",
          "Please agree to the Terms of Service and Privacy Policy.",
        );
        stepValid = false;
      }
    }

    if (!stepValid) {
      setError("Please fix all validation errors before continuing.");
      return;
    }

    fields.forEach((fd) => f.setFieldError(fd, ""));
    if (step === 3) {
      f.setFieldError("verificationFile", "");
      f.setFieldError("agreed", "");
    }

    setError(null);

    if (step < 3) {
      setIsTransitioning(true);
      const nextStep = step + 1;
      setTimeout(() => {
        setStep(nextStep);
        updateUrlStep(nextStep);
        setIsTransitioning(false);
      }, 300);
    } else {
      f.submitForm();
    }
  };

  const handleBack = () => {
    setIsTransitioning(true);
    const nextStep = step - 1;
    setTimeout(() => {
      setStep(nextStep);
      updateUrlStep(nextStep);
      setError(null);
      setIsTransitioning(false);
    }, 300);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50/60 flex items-center justify-center px-4 py-8 relative overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-400/10 blur-[100px] pointer-events-none animate-pulse-subtle" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-orange-400/10 blur-[100px] pointer-events-none animate-pulse-subtle" />
        <div className="relative z-10 w-full">
          <Loader />
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <SuccessScreen
        data={{ firstName: submittedFirstName }}
        onReset={handleReset}
      />
    );
  }

  return (
    <Formik
      initialValues={registrationInitialState}
      validateOnChange={true}
      validateOnBlur={true}
      validateOnMount={false}
      validate={validateForm}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {(formik) => {
        formikRef.current = formik;
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50/60 flex flex-col justify-between relative overflow-hidden pt-24">
            <Navbar />

            <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-400/10 blur-[100px] pointer-events-none animate-pulse-subtle" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-orange-400/10 blur-[100px] pointer-events-none animate-pulse-subtle" />

            <main className="flex-1 flex items-center justify-center px-4 py-8 z-10">
              <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.06),0_12px_48px_rgba(37,99,235,0.12)] border border-blue-600/10 w-full max-w-2xl p-8 sm:p-10 animate-fade-in-up hover:shadow-[0_8px_32px_rgba(37,99,235,0.16)] transition-all duration-300">
                <RegestrationHeader
                  navigate={navigate}
                  title={TITLES[step - 1]}
                  suTitle={SUBTITLES[step - 1]}
                  steps={steps}
                  current={step}
                />

                {error && (
                  <div className="mb-6 p-3.5 bg-red-50 border border-red-200/80 rounded-2xl animate-scale-up">
                    <p className="text-red-600 text-sm font-medium font-['Inter'] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                      {error}
                    </p>
                  </div>
                )}

                <StepContent
                  formik={formik}
                  isTransitioning={isTransitioning}
                  step={step}
                  isLoading={isLoading}
                  onStep1Ready={setStep1Ready}
                  onStep2Ready={setStep2Ready}
                />

                <div className="flex items-center mt-8">
                  <div className="flex items-center gap-2">
                    {step === 1 ? (
                      <>
                        <span className="text-sm text-gray-500 font-['Inter']">
                          Have an account?
                        </span>
                        <button
                          onClick={() => navigate("/login")}
                          className="text-sm font-bold text-blue-600 hover:underline font-['Inter'] cursor-pointer bg-transparent border-none"
                        >
                          Login
                        </button>
                      </>
                    ) : (
                      <Button
                        variant="secondary"
                        onClick={handleBack}
                        icon={<ArrowLeft />}
                        className="shadow-sm hover:shadow transition-all"
                        disabled={isTransitioning}
                      >
                        Back
                      </Button>
                    )}
                  </div>

                  <div className="ml-auto flex items-center gap-3">
                    <Button
                      onClick={handleNext}
                      disabled={
                        isTransitioning ||
                        isLoading ||
                        (step === 1 && !step1Ready) ||
                        (step === 2 && !step2Ready) ||
                        (step === 3 &&
                          (!formik.values.agreed ||
                            !formik.values.verificationFile))
                      }
                      icon={
                        isLoading ? (
                          <LoadingSpinner />
                        ) : step === 3 ? null : (
                          <ArrowRight />
                        )
                      }
                      className="shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition-all duration-200 hover:-translate-y-0.5"
                    >
                      {isLoading
                        ? "Submitting..."
                        : step === 3
                          ? "Submit Registration"
                          : "Next Step"}
                    </Button>
                  </div>
                </div>
              </div>
            </main>

            <Footer />
          </div>
        );
      }}
    </Formik>
  );
}
