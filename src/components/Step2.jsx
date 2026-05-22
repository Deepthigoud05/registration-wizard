import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step2Schema } from "../schemas/formSchema";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Step2({ formData, setFormData, setStep }) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(step2Schema),
    mode: "onChange",
    defaultValues: {
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
    },
  });

  const onSubmit = (data) => {
    setFormData({ ...formData, ...data });
    setStep(3);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Account Details</h2>

      <input
        type="email"
        placeholder="Email"
        {...register("email")}
      />

      {errors.email && (
        <p className="error">{errors.email.message}</p>
      )}

      <div className="password-container">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          {...register("password")}
           />

        <span
          className="eye-icon"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

      {errors.password && (
        <p className="error">{errors.password.message}</p>
      )}

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Confirm Password"
        {...register("confirmPassword")}
      />

      {errors.confirmPassword && (
        <p className="error">{errors.confirmPassword.message}</p>
      )}
      <div className="button-group">
        <button
          type="button"
          onClick={() => setStep(1)}
        >
          Back
        </button>

        <button disabled={!isValid}>
          Next
        </button>
      </div>
    </form>
  );
}

export default Step2;