import LoginForm from "../components/LoginForm";
import "../../../styles/login.css";
import logo from "../../../assets/preproute-logo.jpg";
import image from "../../../assets/login-left-image.jpg"

const LoginPage = () => {
  return (
    <div className="login-container">
      <div className="left-panel">
        <img
          src={image}
          alt="Login Illustration"
          className="illustration"
        />
      </div>

      <div className="right-panel">
        <div className="login-wrapper">
          <img
            src={logo}
            alt="PrepRoute"
            className="logo"
          />

          <h2>Login</h2>

          <p className="subtitle">
            Use your company provided Login credentials
          </p>

          <LoginForm />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;