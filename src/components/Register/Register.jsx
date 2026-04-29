import { useContext, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../Context/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const { createUser } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.target;
    const firstName = form.fName.value;
    const lastName = form.lName.value;
    const email = form.email.value;
    const password = form.password.value;
    const confirmPassword = form.cPassword.value;
    // console.log(
    //   createUser,
    //   firstName,
    //   lastName,
    //   email,
    //   password,
    //   confirmPassword,
    // );
    
    setError("");

    if (!(firstName && lastName)) {
      alert("Please,provide your First and Last name");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    createUser(email, password)
      .then((result) => console.log(result.user))
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
      });
  };

  return (
    <div className="card bg-base-100 border border-gray-300 w-full max-w-lg px-6 md:px-14 py-9 shadow-2xl rounded-sm">
      <div className="card-body">
        <h1 className="text-3xl font-bold mb-6">Create an account</h1>
        <form onSubmit={handleSubmit}>
          <fieldset className="flex flex-col space-y-6">
            {/* Name */}
            <input
              type="text"
              name="fName"
              placeholder="First Name"
              required
              className="border-b-2 border-gray-400 font-medium focus:outline-none py-2 bg-transparent"
            />
            <input
              type="text"
              name="lName"
              placeholder="Last Name"
              required
              className="border-b-2 border-gray-400 font-medium focus:outline-none py-2 bg-transparent"
            />
            {/* Email */}
            <input
              type="email"
              name="email"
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
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="cPassword"
                placeholder="Confirm Password"
                required
                className="w-full border-b-2 border-gray-400 font-medium focus:outline-none py-2 bg-transparent pr-10"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {/* Login Button */}
            <button
              type="submit"
              className="mt-4 px-7 py-3 rounded-sm bg-[#F9A51A] 
                         hover:bg-white hover:border hover:border-[#F9A51A] 
                         text-black font-bold transition-all"
            >
              Create an account
            </button>
          </fieldset>
          <p className="text-center py-4">
            Already have an account?{" "}
            <Link to={"/auth/login"} className="text-[#F9A51A] underline">
              Login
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

export default Register;
