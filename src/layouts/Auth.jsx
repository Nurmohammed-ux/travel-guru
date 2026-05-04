import { Outlet } from "react-router";
import Navbar from "../components/Navbar/Navbar";
import SocialLogin from "../components/SocialLogin/SocialLogin";


const Auth = () => {
  return (
    <div className="min-h-screen container mx-auto bg-white px-4 md:px-10 lg:px-33.75">
      <Navbar showSearch={false} darkLogo={true} />
      <div className="flex justify-center items-center pt-10">
        <Outlet />
      </div>
      <div className="flex flex-row items-center gap-4 pt-6 pb-4 md:px-32 lg:px-104">
        <hr className="w-full text-gray-300" />
        <p className="text-gray-600">Or</p>
        <hr className="w-full text-gray-300" />
      </div>
      <div>
        <SocialLogin />
      </div>
    </div>
  );
};

export default Auth;
