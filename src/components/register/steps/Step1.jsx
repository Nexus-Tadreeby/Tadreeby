import { useState, useEffect } from "react";
import { InputField } from "../../common/InputField";
import { Label } from "../../common/Label";
import {
  UserIcon,
  MailIcon,
  LockIcon,
  CardIcon,
  PhoneIcon,
  EyeIcon,
  WarnIcon,
  CheckIcon,
} from "../../common/Icons";
import { authAPI } from "../../../services/api";

/**
 * @param {{formik: any, onStep1Ready:boolean}} param0
 * @returns
 */
export default function Step1({
  formik,
  onStep1Ready,
}) {
  const { values, errors, setFieldValue, setFieldError } = formik;
  const {
    firstName,
    lastName,
    email,
    phone,
    password,
    confirmPassword,
    nationalId,
  } = values;

  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [liveCheckErrors, setLiveCheckErrors] = useState({});
  const [emailStatus, setEmailStatus] = useState("idle");
  const [nationalIdStatus, setNationalIdStatus] = useState("idle");
  const [suggestedEmail, setSuggestedEmail] = useState(null);

  const handleChange = (field, value) => {
    setFieldValue(field, value);

    // Track live availability check errors separately (not Formik errors)
    if (field === "email" || field === "nationalId") {
      setLiveCheckErrors((prev) => ({ ...prev, [field]: null }));
    }

    // Re-validate confirmPassword when password changes
    if (field === "password") {
      setLiveCheckErrors((prev) => ({ ...prev, confirmPassword: null }));
    }
  };

  const fillSuggestedEmail = () => {
    if (!suggestedEmail) return;
    setFieldValue("email", suggestedEmail);
    setLiveCheckErrors((prev) => ({ ...prev, email: null }));
    setSuggestedEmail(null);
  };

  const passwordChecks = {
    length: (value) => value?.length >= 8 || false,
    uppercase: (value) => /[A-Z]/.test(value || ""),
    lowercase: (value) => /[a-z]/.test(value || ""),
    number: (value) => /[0-9]/.test(value || ""),
    special: (value) => /[!@#$%^&*(),.?":{}|<>]/.test(value || ""),
  };

  const getPasswordCheckIcon = (checkKey) => {
    const checkFn = passwordChecks[checkKey];
    if (!checkFn) return null;
    const isValid = checkFn(password || "");
    return isValid ? (
      <span className="text-green-500">
        <CheckIcon />
      </span>
    ) : (
      <span className="text-red-400">✕</span>
    );
  };

  useEffect(() => {
    const emailValue = email?.trim();
    const controller = new AbortController();

    if (!emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      setSuggestedEmail(null);
      setLiveCheckErrors((prev) => ({ ...prev, email: null }));
      setEmailStatus("idle");
      return;
    }

    setEmailStatus("checking");
    const timeout = setTimeout(async () => {
      try {
        const result = await authAPI.checkEmailAvailability(emailValue, {
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        const isAvailable = result?.status === "AVAILABLE";
        setEmailStatus(isAvailable ? "pass" : "error");
        setSuggestedEmail(result?.suggestedEmail || null);
        setLiveCheckErrors((prev) => ({
          ...prev,
          email: isAvailable
            ? null
            : result.message || "This email is already in use.",
        }));
        setFieldError(
          "email",
          isAvailable ? "" : result.message || "This email is already in use.",
        );
      } catch {
        if (controller.signal.aborted) return;
          setSuggestedEmail(null);
        setLiveCheckErrors((prev) => ({ ...prev, email: null }));
      }
    }, 500);

    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, [email]);

  useEffect(() => {
    const nationalIdValue = nationalId?.trim();
    const controller = new AbortController();

    if (!nationalIdValue || !/^\d{9}$/.test(nationalIdValue)) {
      setLiveCheckErrors((prev) => ({ ...prev, nationalId: null }));
      setNationalIdStatus("idle");
      return;
    }

    setNationalIdStatus("checking");
    const timeout = setTimeout(async () => {
      try {
        const result = await authAPI.checkNationalIdAvailability(
          Number(nationalIdValue),
          { signal: controller.signal },
        );
        if (controller.signal.aborted) return;
        const isAvailable = result?.available === true;
        setNationalIdStatus(isAvailable ? "pass" : "error");
        setLiveCheckErrors((prev) => ({
          ...prev,
          nationalId: isAvailable
            ? null
            : result.message || "This National ID is already in use.",
        }));
        setFieldError(
          "nationalId",
          isAvailable
            ? ""
            : result.message || "This National ID is already in use.",
        );
      } catch {
        if (controller.signal.aborted) return;
          setLiveCheckErrors((prev) => ({ ...prev, nationalId: null }));
      }
    }, 500);

    return () => {
      controller.abort();
      clearTimeout(timeout);
    };
  }, [nationalId]);

  // Step 1 is ready only when both email and nationalId are verified available
  useEffect(() => {
    if (onStep1Ready) {
      const ready =
        emailStatus === "pass" && nationalIdStatus === "pass";
      onStep1Ready(ready);
    }
  }, [emailStatus, nationalIdStatus, onStep1Ready]);

  const getFieldStatus = (field) => {
    if (field === "email") {
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "idle";
      if (emailStatus === "checking") return "checking";
      if (emailStatus === "pass") return "success";
      if (emailStatus === "error") return "error";
      if (liveCheckErrors.email) return "error";
      return "idle";
    }

    if (field === "nationalId") {
      if (!nationalId || !/^\d{9}$/.test(nationalId)) return "idle";
      if (nationalIdStatus === "checking") return "checking";
      if (nationalIdStatus === "pass") return "success";
      if (nationalIdStatus === "error") return "error";
      if (liveCheckErrors.nationalId) return "error";
      return "idle";
    }

    return "idle";
  };

  const getFieldError = (field) => {
    return errors[field] || liveCheckErrors[field] || null;
  };

  return (
    <div className="space-y-5">
      <div className="flex gap-3 bg-orange-50 border border-orange-200 rounded-xl p-4">
        <WarnIcon />
        <p className="text-sm text-orange-700 font-['Inter']">
          <span className="font-bold">Important : </span>
          Your name, email, and ID cannot be changed later.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label icon={<UserIcon />} text="First Name" />
          <InputField
            id="firstName"
            name="firstName"
            icon={<UserIcon />}
            placeholder="e.g. Afnan"
            value={firstName}
            onChange={(e) => handleChange("firstName", e.target.value)}
            maxLength={20}
          />
          {getFieldError("firstName") && (
            <p className="text-xs text-red-500 mt-1 font-['Inter']">
              {getFieldError("firstName")}
            </p>
          )}
        </div>
        <div>
          <Label icon={<UserIcon />} text="Last Name" />
          <InputField
            id="lastName"
            name="lastName"
            icon={<UserIcon />}
            placeholder="e.g. Kullab"
            value={lastName}
            onChange={(e) => handleChange("lastName", e.target.value)}
            maxLength={50}
          />
          {getFieldError("lastName") && (
            <p className="text-xs text-red-500 mt-1 font-['Inter']">
              {getFieldError("lastName")}
            </p>
          )}
        </div>
      </div>

      <div>
        <Label icon={<CardIcon />} text="ID Number" sub="(National ID)" />
        <InputField
          id="nationalId"
          name="nationalId"
          icon={<CardIcon />}
          placeholder="Enter your national ID number"
          value={nationalId}
          onChange={(e) => handleChange("nationalId", e.target.value)}
          maxLength={9}
          status={getFieldStatus("nationalId")}
        />
        {nationalIdStatus === "checking" && (
          <p className="text-xs text-blue-500 mt-1 font-['Inter']">
            Checking National ID...
          </p>
        )}
        {getFieldError("nationalId") && (
          <p className="text-xs text-red-500 mt-1 font-['Inter']">
            {getFieldError("nationalId")}
          </p>
        )}
      </div>

      <div>
        <Label icon={<MailIcon />} text="Email Address" />
        <InputField
          id="email"
          name="email"
          icon={<MailIcon />}
          placeholder="name@example.com"
          type="email"
          value={email}
          onChange={(e) => handleChange("email", e.target.value)}
          status={getFieldStatus("email")}
        />
        {emailStatus === "checking" && (
          <p className="text-xs text-blue-500 mt-1 font-['Inter']">
            Checking email availability...
          </p>
        )}
        {getFieldError("email") && (
          <p className="text-xs text-red-500 mt-1 font-['Inter']">
            {getFieldError("email")}
          </p>
        )}
        {suggestedEmail && (
          <button
            onClick={fillSuggestedEmail}
            className="mt-2 text-xs text-blue-600 underline font-['Inter'] hover:text-blue-800 transition px-3 py-1.5 bg-blue-50 rounded-lg hover:bg-blue-100"
          >
            Did you mean {suggestedEmail}? Use it
          </button>
        )}
      </div>

      <div>
        <Label icon={<PhoneIcon />} text="Phone Number" />
        <InputField
          id="phone"
          name="phone"
          icon={<PhoneIcon />}
          placeholder="e.g. 0597377872"
          value={phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          maxLength={10}
        />
        {getFieldError("phone") && (
          <p className="text-xs text-red-500 mt-1 font-['Inter']">
            {getFieldError("phone")}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label icon={<LockIcon />} text="Password" />
          <InputField
            id="password"
            name="password"
            icon={<LockIcon />}
            placeholder="Minimum 8 characters"
            type={showPass ? "text" : "password"}
            value={password}
            onChange={(e) => handleChange("password", e.target.value)}
            rightIcon={
              <EyeIcon show={showPass} onClick={() => setShowPass((s) => !s)} />
            }
          />
          {getFieldError("password") && (
            <p className="text-xs text-red-500 mt-1 font-['Inter']">
              {getFieldError("password")}
            </p>
          )}
        </div>

        <div>
          <Label icon={<LockIcon />} text="Confirm Password" />
          <InputField
            id="confirmPassword"
            name="confirmPassword"
            icon={<LockIcon />}
            placeholder="Re-enter your password"
            type={showConfirmPass ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => handleChange("confirmPassword", e.target.value)}
            rightIcon={
              <EyeIcon
                show={showConfirmPass}
                onClick={() => setShowConfirmPass((s) => !s)}
              />
            }
          />
          {getFieldError("confirmPassword") && (
            <p className="text-xs text-red-500 mt-1 font-['Inter']">
              {getFieldError("confirmPassword")}
            </p>
          )}
          {confirmPassword && password && password === confirmPassword && (
            <p className="flex items-center gap-1 text-xs text-green-500 mt-1 font-['Inter']">
              <CheckIcon /> Passwords match
            </p>
          )}
        </div>
      </div>

      <div className="mt-2 p-3 bg-blue-50/70 border border-blue-200/70 rounded-lg">
        <div className="grid grid-cols-2 gap-x-4 gap-y-1">
          <p className="flex items-center gap-2 text-xs font-['Inter']">
            {getPasswordCheckIcon("length")}
            <span
              className={
                password?.length >= 8 ? "text-green-600" : "text-gray-500"
              }
            >
              Must contain at least 8 characters
            </span>
          </p>
          <p className="flex items-center gap-2 text-xs font-['Inter']">
            {getPasswordCheckIcon("uppercase")}
            <span
              className={
                /[A-Z]/.test(password || "")
                  ? "text-green-600"
                  : "text-gray-500"
              }
            >
              At least one uppercase letter
            </span>
          </p>
          <p className="flex items-center gap-2 text-xs font-['Inter']">
            {getPasswordCheckIcon("lowercase")}
            <span
              className={
                /[a-z]/.test(password || "")
                  ? "text-green-600"
                  : "text-gray-500"
              }
            >
              At least one lowercase letter
            </span>
          </p>
          <p className="flex items-center gap-2 text-xs font-['Inter']">
            {getPasswordCheckIcon("number")}
            <span
              className={
                /[0-9]/.test(password || "")
                  ? "text-green-600"
                  : "text-gray-500"
              }
            >
              At least one number
            </span>
          </p>
          <p className="flex items-center gap-2 text-xs font-['Inter'] col-span-2">
            {getPasswordCheckIcon("special")}
            <span
              className={
                /[!@#$%^&*(),.?":{}|<>]/.test(password || "")
                  ? "text-green-600"
                  : "text-gray-500"
              }
            >
              At least one special character (!@#$%^&*)
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
