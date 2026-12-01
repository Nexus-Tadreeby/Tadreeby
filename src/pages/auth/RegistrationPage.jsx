// // RegistrationPage.jsx - Updated version

// import { useState } from "react";
// import { useNavigate } from 'react-router-dom';
// import { Header } from "../layout/Header";
// import { Footer } from "../layout/Footer";
// import { StepIndicator } from "../navigation/StepIndicator";
// import { Step1 } from "../steps/Step1";
// import { Step2 } from "../steps/Step2";
// import { Step3 } from "../steps/Step3";
// import { Button } from "../common/Button";
// import { ArrowLeft, ArrowRight, SuccessIcon, ErrorIcon } from "../common/Icons";
// import { authAPI } from "../../services/api";
// import { validateForm, validateField } from "../../utils/validation";
// import { useAuth } from "../../context/AuthContext";
// import { useToast } from "../../context/ToastContext";
// import logo from "../../assets/logo.svg";

// const INITIAL_STATE = {
//   firstName: "",
//   lastName: "",
//   email: "",
//   password: "",
//   confirmPassword: "",
//   nationalId: "",
//   studentNumber: "",
//   universityID: "",
//   specialization: "",
//   phone: "",
//   verificationDocument: "",
//   agreed: false,
// };

// const TITLES = ["Create Your Platform Account", "Your Academic Path", "Verify & Confirm"];
// const SUBTITLES = [
//   "Step 1 of 3 — Basic Information",
//   "Step 2 of 3 — University & Specialization",
//   "Step 3 of 3 — Review & Submit"
// ];

// // Helper function to convert File to Base64
// const fileToBase64 = (file) => {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = () => {
//       // Remove the data:image/jpeg;base64, prefix if needed
//       // The backend might expect just the base64 string without the prefix
//       const base64String = reader.result;
//       resolve(base64String);
//     };
//     reader.onerror = (error) => reject(error);
//   });
// };

// // Helper to build FormData for registration
// const buildRegistrationFormData = (data) => {
//   const formData = new FormData();

//   // Append all text fields (ensure they are strings)
//   formData.append('firstName', data.firstName.trim());
//   formData.append('lastName', data.lastName.trim());
//   formData.append('personalID', String(parseInt(data.nationalId) || 0));
//   formData.append('studentNumber', String(parseInt(data.studentNumber) || 0));
//   formData.append('phone', data.phone || '');
//   formData.append('email', data.email.trim().toLowerCase());
//   formData.append('password', data.password);
//   formData.append('confirmPassword', data.confirmPassword);
//   formData.append('universityId', String(parseInt(data.universityID) || 1));
//   formData.append('major', data.specialization || '');

//   // Append the file – field name should match what the backend expects
//   // (likely 'verificationDocument' or 'file' – check backend documentation)
//   if (data.verificationFile) {
//     formData.append('verificationDocument', data.verificationFile);
//   }

//   return formData;
// };

// function SuccessScreen({ data, onReset }) {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center p-4">
//       <div className="bg-white rounded-3xl shadow-lg p-10 max-w-md w-full text-center">
//         <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//           <SuccessIcon />
//         </div>
//         <h2 className="text-2xl font-bold text-gray-800 mb-2 font-['Inter']">Registration Complete!</h2>
//         <p className="text-gray-500 text-sm font-['Inter']">
//           Welcome to Tadreeby, {data.firstName}! Your account has been created successfully.
//         </p>
//         <button
//           onClick={onReset}
//           className="mt-6 text-blue-600 text-sm underline font-['Inter']"
//         >
//           Start over
//         </button>
//       </div>
//     </div>
//   );
// }

// function ErrorScreen({ error, onRetry, onCancel }) {
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center p-4">
//       <div className="bg-white rounded-3xl shadow-lg p-10 max-w-md w-full text-center">
//         <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
//           <ErrorIcon />
//         </div>
//         <h2 className="text-2xl font-bold text-red-600 mb-2 font-['Inter']">Registration Failed</h2>
//         <p className="text-gray-600 text-sm font-['Inter'] mb-4">
//           {error || "Something went wrong. Please try again."}
//         </p>
//         <div className="flex gap-3 justify-center">
//           <button
//             onClick={onRetry}
//             className="px-6 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition"
//           >
//             Try Again
//           </button>
//           <button
//             onClick={onCancel}
//             className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-semibold hover:bg-gray-300 transition"
//           >
//             Cancel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export function RegistrationPage() {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const { showToast } = useToast();
//   const [step, setStep] = useState(1);
//   const [data, setData] = useState(INITIAL_STATE);
//   const [submitted, setSubmitted] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [validationErrors, setValidationErrors] = useState({});

//   const handleNext = () => {
//     let fieldsToValidate = [];
//     const errors = {};
//     let hasError = false;

//     if (step === 1) {
//       fieldsToValidate = ['firstName', 'lastName', 'email', 'phone', 'password', 'confirmPassword', 'nationalId'];
//     } else if (step === 2) {
//       fieldsToValidate = ['studentNumber', 'universityID', 'specialization'];
//     } else if (step === 3) {
//       if (!data.verificationFile) {
//         errors.verificationFile = "Please upload a verification document";
//         hasError = true;
//       }
//       if (!data.agreed) {
//         errors.agreed = "Please agree to the Terms of Service";
//         hasError = true;
//       }
//     }

//     for (const field of fieldsToValidate) {
//       const error = validateField(field, data[field], data);
//       if (error) {
//         errors[field] = error;
//         hasError = true;
//       }
//     }

//     setValidationErrors(errors);

//     if (hasError) {
//       return;
//     }

//     setValidationErrors({});

//     if (step < 3) {
//       setStep(s => s + 1);
//     } else {
//       handleSubmit();
//     }
//   };

//   const handleBack = () => {
//     setStep(s => s - 1);
//     setValidationErrors({});
//   };

//   const handleReset = () => {
//     setSubmitted(false);
//     setError(null);
//     setValidationErrors({});
//     setStep(1);
//     setData(INITIAL_STATE);
//   };

//   const handleSubmit = async () => {
//   // Validate all fields
//   const errors = validateForm(data);
//   const errorFields = Object.keys(errors);

//   // Validate file upload
//   if (!data.verificationFile) {
//     errors.verificationFile = "Please upload a verification document";
//     errorFields.push('verificationFile');
//   }

//   if (!data.agreed) {
//     errors.agreed = "Please agree to the Terms of Service and Privacy Policy.";
//     errorFields.push('agreed');
//   }

//   if (errorFields.length > 0) {
//     setValidationErrors(errors);
//     setError("Please fix all validation errors before submitting.");
//     return;
//   }

//   setIsLoading(true);
//   setError(null);

//   try {
//     // Build FormData instead of JSON
//     const formData = await buildRegistrationFormData(data);

//     //You can log FormData contents for debugging (optional)
//     for (let [key, value] of formData.entries()) {
//       console.log(key, value);
//     }

//     const response = await authAPI.registerStudent(formData);

//     console.log("✅ Registration successful:", response);

//     const userData = response.user ?? {
//       firstName: data.firstName,
//       lastName: data.lastName,
//       email: data.email,
//       role: "STUDENT",
//     };

//     login(userData, response.accessToken, response.refreshToken);
//     showToast(`Registration complete! Welcome to Tadreeby, ${userData.firstName}.`, "success");

//     if (response.sessionId) {
//       localStorage.setItem('sessionId', response.sessionId);
//     }

//     setSubmitted(true);
//     navigate('/student/profile', {
//       replace: true,
//       state: {
//         registrationSuccess: true,
//         message: 'Your account is pending.',
//       },
//     });
//   } catch (err) {
//     console.error("❌ Registration error:", err);

//     let errorMessage = "Registration failed. Please try again.";
//     let fieldErrors = {};

//     if (err.data) {
//       // ✅ Parse the fields array from the response
//       if (err.data.fields && Array.isArray(err.data.fields)) {
//         // Group errors by field
//         err.data.fields.forEach(({ field, message }) => {
//           if (!fieldErrors[field]) {
//             fieldErrors[field] = [];
//           }
//           fieldErrors[field].push(message);
//         });

//         // Create a readable error message
//         const errorMessages = Object.entries(fieldErrors)
//           .map(([field, messages]) => `${field}: ${messages.join('; ')}`)
//           .join('. ');

//         errorMessage = `Validation failed: ${errorMessages}`;

//         // Map backend field names to frontend field names
//         const fieldMapping = {
//           'personalID': 'nationalId',
//           'universityId': 'universityID',
//           'confirmPassword': 'confirmPassword',
//           'studentNumber': 'studentNumber',
//         };

//         // Set validation errors for the form
//         const formErrors = {};
//         Object.entries(fieldErrors).forEach(([field, messages]) => {
//           const mappedField = fieldMapping[field] || field;
//           formErrors[mappedField] = messages.join(' ');
//         });

//         setValidationErrors(formErrors);

//         console.log("📝 Field errors from backend:", fieldErrors);
//         console.log("📝 Mapped form errors:", formErrors);

//       } else if (err.data.message) {
//         errorMessage = err.data.message;
//       } else {
//         errorMessage = JSON.stringify(err.data);
//       }
//     }

//     setError(errorMessage);
//   } finally {
//     setIsLoading(false);
//   }
// };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50/60 flex flex-col justify-between relative overflow-hidden">
//       {/* Ambient background glows */}
//       <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-400/10 blur-[100px] pointer-events-none animate-pulse-subtle" />
//       <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-orange-400/10 blur-[100px] pointer-events-none animate-pulse-subtle" />

//       {/* <Header className="glass-header">
//         <div className="w-180"></div>
//       </Header> */}

//       <main className="flex-1 flex items-center justify-center px-4 py-8 z-10">

//         <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.06),0_12px_48px_rgba(37,99,235,0.12)] border border-blue-600/10 w-full max-w-2xl p-8 sm:p-10 animate-fade-in-up hover:shadow-[0_8px_32px_rgba(37,99,235,0.16)] transition-all duration-300">
//          <div className="flex justify-center mb-6 transition-transform hover:scale-105 duration-300" onClick={() => navigate("/") }>
//                      <img src={logo} alt="Tadreeby Logo" className="h-9 w-auto" />
//           </div>
//           <p className="font-['Inter'] font-bold text-[11px] leading-4 tracking-[1.5px]  text-center uppercase text-blue-600 mb-2">
//             Student Registration
//           </p>

//           <h1 className="font-['Inter'] font-extrabold text-[24px] leading-[28px] tracking-[-0.4px]  text-center text-gray-900 mb-1">
//             {TITLES[step - 1]}
//           </h1>

//           <p className="font-['Inter'] font-medium text-[13.5px]  text-center leading-5 text-gray-400 mb-7">
//             {SUBTITLES[step - 1]}
//           </p>

//           <StepIndicator current={step} />

//           {error && (
//             <div className="mb-6 p-3.5 bg-red-50 border border-red-200/80 rounded-2xl animate-scale-up">
//               <p className="text-red-600 text-sm font-medium font-['Inter'] flex items-center gap-2">
//                 <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
//                 {error}
//               </p>
//             </div>
//           )}

//           <div className="key-step-container animate-fade-in">
//             {step === 1 && <Step1 data={data} setData={setData} validationErrors={validationErrors} />}
//             {step === 2 && <Step2 data={data} setData={setData} validationErrors={validationErrors} />}
//             {step === 3 && <Step3 data={data} setData={setData} validationErrors={validationErrors} />}
//           </div>

//           <div className="flex items-center justify-between mb-6">
//           <div className={`flex mt-8 ${step == 1 ? "justify-between" : "justify-end"}`}>
//             {step == 1 && (
//               <div className="flex items-center justify-between mb-6">
//                 <div className="flex items-center gap-2">
//                   <span className="text-sm text-gray-500 font-['Inter']">
//                     Have an account?
//                   </span>
//                   <button
//                     onClick={() => navigate("/login")}
//                     className="text-sm font-bold text-blue-600 hover:underline font-['Inter'] cursor-pointer bg-transparent border-none"
//                   >
//                     Login
//                   </button>
//                 </div>

//               </div>
//             )}
//           </div>
//             <Button
//               onClick={handleNext}
//               disabled={isLoading || (step === 3 && (!data.agreed || !data.verificationFile))}
//               icon={isLoading ? <LoadingSpinner /> : (step === 3 ? null : <ArrowRight />)}
//               className="shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition-all duration-200 hover:-translate-y-0.5"
//             >
//               {isLoading ? "Submitting..." : (step === 3 ? "Submit Registration" : "Next Step")}
//             </Button>

//           </div>

//           <div className={`flex mt-8 ${step > 1 ? "justify-between" : "justify-end"}`}>
//             {step > 1 && (
//               <Button variant="secondary" onClick={handleBack} icon={<ArrowLeft />} className="shadow-sm hover:shadow transition-all">
//                 Back
//               </Button>
//             )}

//             {/* <Button
//               onClick={handleNext}
//               disabled={isLoading || (step === 3 && (!data.agreed || !data.verificationFile))}
//               icon={isLoading ? <LoadingSpinner /> : (step === 3 ? null : <ArrowRight />)}
//               className="shadow-[0_4px_14px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.4)] transition-all duration-200 hover:-translate-y-0.5"
//             >
//               {isLoading ? "Submitting..." : (step === 3 ? "Submit Registration" : "Next Step")}
//             </Button> */}

//           </div>

//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// }

// function LoadingSpinner() {
//   return (
//     <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
//       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
//       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
//     </svg>
//   );
// }

// RegistrationPage.jsx - Final version with proper left/right layout

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Footer } from "../../layout/Footer";
import { Navbar } from "../../layout/Navbar";
import { StepIndicator } from "../../components/navigation/StepIndicator";
import { Step1 } from "../../components/steps/Step1";
import { Step2 } from "../../components/steps/Step2";
import { Step3 } from "../../components/steps/Step3";
import Loader from "../Loader";
import { Button } from "../../components/common/Button";
import {
  ArrowLeft,
  ArrowRight,
  SuccessIcon,
  ErrorIcon,
} from "../../components/common/Icons";
import { authAPI } from "../../services/api";
import { validateForm, validateField } from "../../utils/validation";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import logo from "../../assets/logo.svg";

const INITIAL_STATE = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
  nationalId: "",
  studentNumber: "",
  universityID: "",
  specialization: "",
  phone: "",
  verificationDocument: "",
  agreed: false,
};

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

// Helper function to convert File to Base64
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64String = reader.result;
      resolve(base64String);
    };
    reader.onerror = (error) => reject(error);
  });
};

// Helper to build FormData for registration
const buildRegistrationFormData = (data) => {
  const formData = new FormData();

  formData.append("firstName", data.firstName.trim());
  formData.append("lastName", data.lastName.trim());
  formData.append("personalID", String(parseInt(data.nationalId) || 0));
  formData.append("studentNumber", String(parseInt(data.studentNumber) || 0));
  formData.append("phone", data.phone || "");
  formData.append("email", data.email.trim().toLowerCase());
  formData.append("password", data.password);
  formData.append("confirmPassword", data.confirmPassword);
  formData.append("universityId", String(parseInt(data.universityID) || 1));
  formData.append("major", data.specialization || "");

  if (data.verificationFile) {
    formData.append("verificationDocument", data.verificationFile);
  }

  return formData;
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

function ErrorScreen({ error, onRetry, onCancel }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-lg p-10 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ErrorIcon />
        </div>
        <h2 className="text-2xl font-bold text-red-600 mb-2 font-['Inter']">
          Registration Failed
        </h2>
        <p className="text-gray-600 text-sm font-['Inter'] mb-4">
          {error || "Something went wrong. Please try again."}
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={onRetry}
            className="px-6 py-2 bg-blue-600 text-white rounded-full text-sm font-semibold hover:bg-blue-700 transition"
          >
            Try Again
          </button>
          <button
            onClick={onCancel}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-semibold hover:bg-gray-300 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export function RegistrationPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();
  const [step, setStep] = useState(1);
  const [data, setData] = useState(INITIAL_STATE);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNext = () => {
    let fieldsToValidate = [];
    const errors = {};
    let hasError = false;

    if (step === 1) {
      fieldsToValidate = [
        "firstName",
        "lastName",
        "email",
        "phone",
        "password",
        "confirmPassword",
        "nationalId",
      ];
    } else if (step === 2) {
      fieldsToValidate = ["studentNumber", "universityID", "specialization"];
    } else if (step === 3) {
      if (!data.verificationFile) {
        errors.verificationFile = "Please upload a verification document";
        hasError = true;
      }
      if (!data.agreed) {
        errors.agreed = "Please agree to the Terms of Service";
        hasError = true;
      }
    }

    for (const field of fieldsToValidate) {
      const error = validateField(field, data[field], data);
      if (error) {
        errors[field] = error;
        hasError = true;
      }
    }

    setValidationErrors(errors);

    if (hasError) {
      return;
    }

    setValidationErrors({});

    if (step < 3) {
      setIsTransitioning(true);
      setTimeout(() => {
        setStep((s) => s + 1);
        setIsTransitioning(false);
      }, 300);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setStep((s) => s - 1);
      setValidationErrors({});
      setIsTransitioning(false);
    }, 300);
  };

  const handleReset = () => {
    setSubmitted(false);
    setError(null);
    setValidationErrors({});
    setStep(1);
    setData(INITIAL_STATE);
  };

  const waitForMinimumLoaderDuration = (startedAt) => {
    const elapsed = Date.now() - startedAt;
    const remaining = 9000 - elapsed;

    if (remaining > 0) {
      return new Promise((resolve) => setTimeout(resolve, remaining));
    }

    return Promise.resolve();
  };

  const handleSubmit = async () => {
    const errors = validateForm(data);
    const errorFields = Object.keys(errors);

    if (!data.verificationFile) {
      errors.verificationFile = "Please upload a verification document";
      errorFields.push("verificationFile");
    }

    if (!data.agreed) {
      errors.agreed =
        "Please agree to the Terms of Service and Privacy Policy.";
      errorFields.push("agreed");
    }

    if (errorFields.length > 0) {
      setValidationErrors(errors);
      setError("Please fix all validation errors before submitting.");
      return;
    }

    const startedAt = Date.now();
    setError(null);
    setIsLoading(true);

    try {
      const formData = await buildRegistrationFormData(data);

      for (let [key, value] of formData.entries()) {
        console.log(key, value);
      }

      const response = await authAPI.registerStudent(formData);

      console.log("✅ Registration successful:", response);

      await waitForMinimumLoaderDuration(startedAt);

      const userData = response.user ?? {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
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

      setSubmitted(true);
      navigate("/student/profile", {
        replace: true,
        state: {
          registrationSuccess: true,
          message: "Your account is pending.",
        },
      });
    } catch (err) {
      console.error("❌ Registration error:", err);
      setIsLoading(false);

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

          setValidationErrors(formErrors);

          console.log("📝 Field errors from backend:", fieldErrors);
          console.log("📝 Mapped form errors:", formErrors);
        } else if (err.data.message) {
          errorMessage = err.data.message;
        } else {
          errorMessage = JSON.stringify(err.data);
        }
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50/60 flex flex-col justify-between relative overflow-hidden pt-24">
      <Navbar />

      {/* Ambient background glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-400/10 blur-[100px] pointer-events-none animate-pulse-subtle" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-orange-400/10 blur-[100px] pointer-events-none animate-pulse-subtle" />

      <main className="flex-1 flex items-center justify-center px-4 py-8 z-10">
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.06),0_12px_48px_rgba(37,99,235,0.12)] border border-blue-600/10 w-full max-w-2xl p-8 sm:p-10 animate-fade-in-up hover:shadow-[0_8px_32px_rgba(37,99,235,0.16)] transition-all duration-300">
          <div
            className="flex justify-center mb-6 transition-transform hover:scale-105 duration-300"
            onClick={() => navigate("/")}
          >
            <img src={logo} alt="Tadreeby Logo" className="h-9 w-auto" />
          </div>

          <p className="font-['Inter'] font-bold text-[11px] leading-4 tracking-[1.5px] text-center uppercase text-blue-600 mb-2">
            Student Registration
          </p>

          <h1 className="font-['Inter'] font-extrabold text-[24px] leading-[28px] tracking-[-0.4px] text-center text-gray-900 mb-1">
            {TITLES[step - 1]}
          </h1>

          <p className="font-['Inter'] font-medium text-[13.5px] text-center leading-5 text-gray-400 mb-7">
            {SUBTITLES[step - 1]}
          </p>

          <StepIndicator current={step} />

          {error && (
            <div className="mb-6 p-3.5 bg-red-50 border border-red-200/80 rounded-2xl animate-scale-up">
              <p className="text-red-600 text-sm font-medium font-['Inter'] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
                {error}
              </p>
            </div>
          )}

          {/* ============================================================ */}
          {/* STEP CONTENT – Pop-out animation + fixed min-height + loading overlay */}
          {/* ============================================================ */}
          <div
            className="key-step-container animate-pop-out relative"
            style={{ minHeight: "340px" }}
          >
            {/* Content fades out when transitioning */}
            <div
              className={`transition-opacity duration-200 ${
                isTransitioning ? "opacity-0" : "opacity-100"
              }`}
            >
              {step === 1 && (
                <Step1
                  data={data}
                  setData={setData}
                  validationErrors={validationErrors}
                />
              )}
              {step === 2 && (
                <Step2
                  data={data}
                  setData={setData}
                  validationErrors={validationErrors}
                />
              )}
              {step === 3 && (
                <Step3
                  data={data}
                  setData={setData}
                  validationErrors={validationErrors}
                  isLoading={isLoading}
                />
              )}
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

          {/* ============================================================ */}
          {/* BOTTOM ROW: Left side (Back / Have an account?) + Right side (Next) */}
          {/* ============================================================ */}
          <div className="flex items-center mt-8">
            {/* Left side */}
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

            {/* Right side – always aligned to the right */}
            <div className="ml-auto flex items-center gap-3">
              <Button
                onClick={handleNext}
                disabled={
                  isTransitioning ||
                  isLoading ||
                  (step === 3 && (!data.agreed || !data.verificationFile))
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

      {/* ============================================================ */}
      {/* Inline styles for the pop-out animation */}
      {/* ============================================================ */}
      <style>{`
        @keyframes popOut {
          0% {
            opacity: 0;
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-pop-out {
          animation: popOut 0.3s cubic-bezier(0.2, 0.9, 0.3, 1) forwards;
        }
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}
