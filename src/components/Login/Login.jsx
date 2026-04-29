import { Link } from "react-router";

const Login = () => {
  return (
    <div className="card bg-base-100 border border-gray-300 mt-5 w-full max-w-lg px-14 py-9 shadow-2xl rounded-sm">
      <div className="card-body">
        <h1 className="text-3xl font-bold mb-6">Login</h1>
        <form>
          <fieldset className="flex flex-col space-y-6">
            {/* Email */}
            <input
              type="email"
              placeholder="Username or Email"
              className="border-b-2 border-gray-400 font-medium focus:outline-none py-2 bg-transparent"
            />
            {/* Password */}
            <input
              type="password"
              placeholder="Password"
              className="border-b-2 border-gray-400 font-medium focus:outline-none py-2 bg-transparent"
            />
            {/* Checkbox + Forgot */}
            <div className="flex items-center justify-between text-base font-medium mt-2">
              {/* Checkbox */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-[#F9A51A]" />
                Remember Me
              </label>
              {/* Forgot Password */}
              <Link className="text-[#F9A51A] underline">Forgot Password?</Link>
            </div>
            {/* Login Button (same as navbar) */}
            <button
              className="mt-4 px-7 py-3 rounded-sm bg-[#F9A51A] 
                         hover:bg-white hover:border hover:border-[#F9A51A] 
                         text-black font-bold transition-all"
            >
              Login
            </button>
          </fieldset>
          <p className="text-center py-4">
            Don't have an account?{" "}
            <Link to={"/auth/register"} className="text-[#F9A51A] underline">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
