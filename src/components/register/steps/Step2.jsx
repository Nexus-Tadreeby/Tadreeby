import { useState, useEffect } from "react";
import { InputField } from "../../common/InputField";
import { Label } from "../../common/Label";
import {
  CalendarIcon,
  BuildingIcon,
  CodeIcon,
  ChevronDown,
  InfoIcon,
} from "../../common/Icons";
import { authAPI } from "../../../services/api";
import { registrationSchema } from "../../../schema/registration";
import { useUniversities } from "../../../hooks/useUniversities";
import { useMajors } from "../../../hooks/useMajors";

// const UNIVERSITIES = [
//   { id: 1, name: "Al Azhar University - Gaza" },
//   { id: 2, name: "Islamic University of Gaza" },
//   { id: 3, name: "Al-Aqsa University" },
//   { id: 4, name: "University of Palestine" },
//   { id: 5, name: "Gaza University" },
//   { id: 6, name: "Israa University" },
//   { id: 7, name: "Al-Quds Open University" },
//   { id: 8, name: "University College of Applied Sciences (UCAS)" },
// ];

const SPECIALIZATIONS = [
  "Computer Science",
  "Software Engineering",
  "Information Technology",
  "Cybersecurity",
  "Data Science",
  "Artificial Intelligence",
  "Network Engineering",
];

/**
 * @param {{formik: any}} param0
 * @returns
 */
export function Step2({ formik }) {
  const { values, errors, setFieldValue, setFieldError } = formik;
  const { studentNumber, universityID, specialization } = values;

  const {
    data: universities,
    isLoading: loadingUniversities,
    error: errUniversities,
  } = useUniversities();

  const {
    data: majors,
    isLoading: loadingMajors,
    error: errMajors,
  } = useMajors(universityID);

  const [liveCheckErrors, setLiveCheckErrors] = useState({});
  const [studentNumberAvailability, setStudentNumberAvailability] =
    useState(null);
  const [isCheckingStudentNumber, setIsCheckingStudentNumber] = useState(false);

  const handleChange = (field, value) => {
    setFieldValue(field, value);

    // Validate the changed field immediately using Zod
    const fieldSchema = registrationSchema.shape[field];
    if (fieldSchema) {
      const result = fieldSchema.safeParse(value);
      setFieldError(
        field,
        result.success ? "" : result.error.issues[0].message,
      );
    }
  };

  useEffect(() => {
    const studentNumberValue = studentNumber?.trim();
    const universityId = universityID;

    if (
      !studentNumberValue ||
      !universityId ||
      !/^\d+$/.test(studentNumberValue) ||
      studentNumberValue.length < 7 ||
      studentNumberValue.length > 15
    ) {
      setStudentNumberAvailability(null);
      setLiveCheckErrors((prev) => ({ ...prev, studentNumber: null }));
      setIsCheckingStudentNumber(false);
      return;
    }

    let active = true;
    setIsCheckingStudentNumber(true);
    const timeout = setTimeout(async () => {
      try {
        const result = await authAPI.checkStudentNumberAvailability(
          Number(studentNumberValue),
          Number(universityId),
        );
        if (!active) return;
        const isAvailable = result?.available === true;
        setStudentNumberAvailability(isAvailable ? true : false);
        setLiveCheckErrors((prev) => ({
          ...prev,
          studentNumber: isAvailable
            ? null
            : result.message ||
              "This student number is already in use for this university.",
        }));
      } catch {
        if (!active) return;
        setStudentNumberAvailability(null);
        setLiveCheckErrors((prev) => ({ ...prev, studentNumber: null }));
      } finally {
        if (active) setIsCheckingStudentNumber(false);
      }
    }, 500);

    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [studentNumber, universityID]);

  const getFieldStatus = (field) => {
    if (field === "studentNumber") {
      const studentNumberValue = studentNumber?.trim();
      const universityId = universityID;
      if (
        !studentNumberValue ||
        !universityId ||
        !/^\d+$/.test(studentNumberValue) ||
        studentNumberValue.length < 7 ||
        studentNumberValue.length > 15
      ) {
        return "idle";
      }
      if (isCheckingStudentNumber) return "checking";
      if (studentNumberAvailability === true) return "success";
      if (liveCheckErrors.studentNumber) return "error";
      return "idle";
    }

    return "idle";
  };

  const getFieldError = (field) => {
    return errors[field] || liveCheckErrors[field] || null;
  };

  return (
    <div className="space-y-5">
      <div>
        <Label icon={<CalendarIcon />} text="Student Number" />
        <p className="flex items-center gap-1.5 text-xs text-orange-400 mt-1.5 ml-1 font-['Inter']">
          <InfoIcon /> Your official student ID issued by your university
        </p>
        <InputField
          id="studentNumber"
          name="studentNumber"
          icon={<CalendarIcon />}
          placeholder="Your official student number"
          value={studentNumber}
          onChange={(e) => handleChange("studentNumber", e.target.value)}
          maxLength={15}
          status={getFieldStatus("studentNumber")}
        />
        {isCheckingStudentNumber && (
          <p className="text-xs text-blue-500 mt-1 font-['Inter']">
            Checking student number...
          </p>
        )}
        {getFieldError("studentNumber") && (
          <p className="text-xs text-red-500 mt-1 font-['Inter']">
            {getFieldError("studentNumber")}
          </p>
        )}
      </div>

      <div>
        <Label icon={<BuildingIcon />} text="University" />
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <BuildingIcon />
          </span>
          <select
            id="universityID"
            name="universityID"
            value={universityID || ""}
            onChange={(e) => handleChange("universityID", e.target.value)}
            className={`w-full pl-10 pr-10 py-3 rounded-xl border ${
              getFieldError("universityID")
                ? "border-red-500"
                : "border-gray-200"
            } bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none transition font-['Inter']`}
          >
            <option value="">Select University</option>
            {loadingUniversities ? (
              <option value="" disabled>
                Loading universities...
              </option>
            ) : universities.length === 0 && errUniversities ? (
              <option value="" disabled>
                No universities to show
              </option>
            ) : (
              universities?.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))
            )}
          </select>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <ChevronDown />
          </span>
        </div>
        {getFieldError("universityID") && (
          <p className="text-xs text-red-500 mt-1 font-['Inter']">
            {getFieldError("universityID")}
          </p>
        )}
      </div>

      <div>
        <Label icon={<CodeIcon />} text="Technical Specialization" />
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <CodeIcon />
          </span>
          <select
            id="specialization"
            name="specialization"
            value={specialization}
            onChange={(e) => handleChange("specialization", e.target.value)}
            className={`w-full pl-10 pr-10 py-3 rounded-xl border ${
              getFieldError("specialization")
                ? "border-red-500"
                : "border-gray-200"
            } bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none transition font-['Inter']`}
          >
            <option value="">Select your specialization</option>
            {!universityID ? (
              <option value="" disabled>
                Select a university first
              </option>
            ) : loadingMajors ? (
              <option value="" disabled>
                Loading majors...
              </option>
            ) : majors.length === 0 && errMajors ? (
              <option value="" disabled>
                No majors to show
              </option>
            ) : (
              majors?.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))
            )}
          </select>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <ChevronDown />
          </span>
        </div>
        {getFieldError("specialization") && (
          <p className="text-xs text-red-500 mt-1 font-['Inter']">
            {getFieldError("specialization")}
          </p>
        )}
      </div>
    </div>
  );
}
