import LoginForm from "../login/LoginForm";
import LogoSection from "../login/LogoSection";

function Login() {
  return (
    <div className="flex h-screen">
      <LogoSection />
      <LoginForm />
    </div>
  );
}

export default Login;