import { useContext, useRef, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";

const Login = () => {
  const { signInUser, forgetPassword } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const emailRef = useRef();
  // console.log(location);

  const handleLogin = (event) => {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;
    // const remember = form.rememberMe.checked;
    // console.log(email, password, remember);

    setError("");

    signInUser(email, password)
      .then((result) => {
        // console.log(result.user);
        navigate(location?.state || "/");
      })
      .catch((error) => {
        // console.log(error.message);
        setError(error.message);
      });
  };

  const handleResetPassword = (event) => {
    event.preventDefault();
    const email = emailRef.current.value;
    forgetPassword(email)
      .then(() => {
        setError("")
        alert("Password Reset email has sent");
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
      });
  };

  return (
    <div className="card bg-base-100 border border-gray-300 mt-5 w-full max-w-lg px-6 md:px-14 py-9 shadow-2xl rounded-sm">
      <div className="card-body">
        <h1 className="text-3xl font-bold mb-6">Login</h1>
        <form onSubmit={handleLogin}>
          <fieldset className="flex flex-col space-y-6">
            {/* Email */}
            <input
              type="email"
              name="email"
              ref={emailRef}
              required
              placeholder="Username or Email"
              className="border-b-2 border-gray-400 font-medium focus:outline-none py-2 bg-transparent"
            />
            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                required
                className="w-full border-b-2 border-gray-400 font-medium focus:outline-none py-2 bg-transparent pr-10"
              />

              {/* Toggle Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowPassword(!showPassword);
                }}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {/* Checkbox + Forgot */}
            <div className="flex flex-row gap-12 md:gap-0 items-center justify-between text-base font-medium mt-2">
              {/* Checkbox */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  name="rememberMe"
                  type="checkbox"
                  className="text-[#F9A51A]"
                />
                Remember Me
              </label>
              {/* Forgot Password */}
              <Link
                onClick={handleResetPassword}
                className="text-[#F9A51A] underline"
              >
                Forgot Password?
              </Link>
            </div>
            {/* Login Button */}
            <button
              type="submit"
              className="mt-4 px-7 py-3 rounded-sm bg-[#F9A51A] 
                         hover:bg-white hover:border hover:border-[#F9A51A] 
                         text-black font-bold transition-all"
            >
              Login
            </button>
          </fieldset>
          <p className="text-center px-6 md:px-0 py-4">
            Don't have an account?{" "}
            <Link to={"/auth/register"} className="text-[#F9A51A] underline">
              Create an account
            </Link>
          </p>
          {error && (
            <p className="text-red-500 text-sm mt-2 text-center">{error}</p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;
