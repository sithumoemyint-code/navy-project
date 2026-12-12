import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "../schema/LoginValidation";

export const useLoginForm = () => {
  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      vmyCode: "",
      phoneNumber: "",
      password: "",
      captchaCode: "",
    },
  });
  return {
    control,
    handleSubmit,
    setError,
    clearErrors,
    setValue,
    watch,
    trigger,
    errors,
  };
};
