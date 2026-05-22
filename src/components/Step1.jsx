import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step1Schema } from "../schemas/formSchema";

function Step1({ formData, setFormData, setStep }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(step1Schema),
    mode: "onChange",
    defaultValues: {
      firstName: formData.firstName,
      lastName: formData.lastName,
      dob: formData.dob,
    },
  });

  const onSubmit = (data) => {
    setFormData({ ...formData, ...data });
    setStep(2);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Personal Information</h2>

      <input
        type="text"
        placeholder="First Name"
        {...register("firstName")}
      />

      {errors.firstName && (
        <p className="error">{errors.firstName.message}</p>
      )}

      <input
        type="text"
        placeholder="Last Name"
        {...register("lastName")}
      />
      {errors.lastName && (
        <p className="error">{errors.lastName.message}</p>
      )}

      <input type="date" {...register("dob")} />

      {errors.dob && (
        <p className="error">{errors.dob.message}</p>
      )}

      <button disabled={!isValid}>
        Next
      </button>
    </form>
  );
}

export default Step1;