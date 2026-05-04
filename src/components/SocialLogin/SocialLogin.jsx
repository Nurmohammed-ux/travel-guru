import { useContext } from "react";
import { FcGoogle } from "react-icons/fc";
import { RiFacebookCircleFill } from "react-icons/ri";
import { AuthContext } from "../../Context/AuthContext";
import { useLocation, useNavigate } from "react-router";

const SocialLogin = () => {
  const { signInWithGoogle } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLoginWithGoogle = () => {
    signInWithGoogle()
      .then((result) => {
        // console.log(result.user);
        navigate(location?.state || "/");
      })
      .catch((error) => console.log(error.message));
  };
  return (
    <div className="flex flex-col justify-center pb-6 md:px-32 lg:px-104">
      <button
        className="mt-3 px-1 py-2 border border-gray-300 rounded-full  flex items-center gap-6 md:gap-22
                         hover:bg-white hover:border hover:border-[#F9A51A] 
                         text-black hover:text-[#F9A51A] font-semibold transition-all hover:scale-105"
      >
        <RiFacebookCircleFill size={28} fill="blue" />
        Continue with Facebook
      </button>
      <button
        onClick={handleLoginWithGoogle}
        className="mt-3 px-1 py-2 border border-gray-300 rounded-full flex items-center gap-8 md:gap-24
                         hover:bg-white hover:border hover:border-[#F9A51A] 
                         text-black hover:text-[#F9A51A] font-semibold transition-all hover:scale-105"
      >
        <FcGoogle size={28} />
        Continue with Google
      </button>
    </div>
  );
};

export default SocialLogin;
