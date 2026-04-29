import { Link } from "react-router";

const Register = () => {
  return (
    <div className="card bg-base-100 border border-gray-300 w-full max-w-lg px-14 py-9 shadow-2xl rounded-sm">
      <div className="card-body">
        <h1 className="text-3xl font-bold mb-6">Create an account</h1>
        <form>
          <fieldset className="flex flex-col space-y-6">
            {/* Name */}
            <input
              type="text"
              placeholder="First Name"
              className="border-b-2 border-gray-400 font-medium focus:outline-none py-2 bg-transparent"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="border-b-2 border-gray-400 font-medium focus:outline-none py-2 bg-transparent"
            />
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
            <input
              type="password"
              placeholder="Confirm Password"
              className="border-b-2 border-gray-400 font-medium focus:outline-none py-2 bg-transparent"
            />
            {/* Login Button (same as navbar) */}
            <button
              className="mt-4 px-7 py-3 rounded-sm bg-[#F9A51A] 
                         hover:bg-white hover:border hover:border-[#F9A51A] 
                         text-black font-bold transition-all"
            >
              Create an account
            </button>
          </fieldset>
          <p className="text-center py-4">
            Already have an account?{" "}
            <Link to={"/auth/login"} className="text-[#F9A51A] underline">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;