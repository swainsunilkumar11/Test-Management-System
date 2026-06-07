import { useForm } from "react-hook-form";
import Input from "../../../components/common/Input";
import Button from "../../../components/common/Button";
import { loginUser } from "../services/authService";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../store/authSlice";
import type { LoginRequest } from "../types/auth.types";

const LoginForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginRequest>();

  const onSubmit = async (data: LoginRequest) => {
    console.log("FORM DATA:", data);

    try {
      const response = await loginUser(data);

      console.log("LOGIN RESPONSE:", response);

      localStorage.setItem(
        "token",
        response.data.token
      );

      dispatch(
        loginSuccess(response.data.token)
      );

      navigate("/dashboard");
    } catch (error: any) {
      console.log(
        "ERROR RESPONSE:",
        error?.response?.data
      );

      alert("Invalid Credentials");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input
        label="User ID"
        placeholder="Enter User ID"
        error={errors.userId?.message}
        {...register("userId", {
          required: "User ID is required",
        })}
      />

      <Input
        type="password"
        label="Password"
        placeholder="Enter Password"
        error={errors.password?.message}
        {...register("password", {
          required: "Password is required",
        })}
      />

      <div className="forgot-password">
        <a href="#">
          Forgot password?
        </a>
      </div>

      <Button
        className="login-btn"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting
          ? "Logging In..."
          : "Login"}
      </Button>
    </form>
  );
};

export default LoginForm;