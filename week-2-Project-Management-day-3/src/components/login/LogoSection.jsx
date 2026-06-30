import loginImage from "../../assets/logoo.png";
function LogoSection() {
  return (
    <div className="w-1/2 bg-[#09051F] flex items-center justify-center">
      <img
        src={loginImage}
        alt="Login"
        className="w-[70%] object-contain"
      />
    </div>
  );
}

export default LogoSection;