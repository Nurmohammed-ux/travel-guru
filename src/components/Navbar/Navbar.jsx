import { Link, NavLink } from "react-router";
import logo from "../../assets/logo.png";
import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";

const Navbar = ({ showSearch = true, darkLogo = false }) => {
  const { user, logOut } = useContext(AuthContext);
  // console.log(user);
  const navLinks = [
    { name: "News", path: "/news" },
    { name: "Destination", path: `/` },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];
  // const links = (
  //   <>
  //     <NavLink
  //       to="/news"
  //       className="px-5 py-2 rounded-lg font-bold text-sm font-syne
  //                    bg-amber text-white transition-all hover:brightness-110"
  //     >
  //       News
  //     </NavLink>
  //     <NavLink
  //       to="/destination"
  //       className="px-5 py-2 rounded-lg font-bold text-sm font-syne
  //                    bg-amber text-white transition-all hover:brightness-110"
  //     >
  //       Destination
  //     </NavLink>
  //     <NavLink
  //       to="/blog"
  //       className="px-5 py-2 rounded-lg font-bold text-sm font-syne
  //                    bg-amber text-white transition-all hover:brightness-110"
  //     >
  //       Blog
  //     </NavLink>
  //     <NavLink
  //       to="/contact"
  //       className="px-5 py-2 rounded-lg font-bold text-sm font-syne
  //                    bg-amber text-white transition-all hover:brightness-110"
  //     >
  //       Contact
  //     </NavLink>
  //   </>
  // );

  const handleLogOut = () => {
    logOut()
      .then(() => {
        // Sign-out successful.
      })
      .catch((error) => {
        // An error happened.
        console.log(error.message);
      });
  };

  return (
    <nav className="flex flex-col gap-5 md:flex-row md:gap-0 px-4 md:px-0 justify-between items-center pt-9.5">
      <div className="nav-left md:mr-12">
        <img
          onClick={() => document.getElementById("my_modal_3").showModal()}
          className={`h-14 w-30 ${darkLogo ? "" : "invert"}`}
          src={logo}
          alt="Logo"
        />
      </div>
      {showSearch && (
        <div className="search-bar bg-white/20 text-white flex font-medium items-center space-x-4 py-2 pl-3.5 pr-30 rounded-lg border border-white/50">
          <svg
            className="search-icon"
            width="18"
            height="18"
            fill="none"
            viewBox="0 0 24 24"
            stroke="white"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            className="search-input outline-0"
            placeholder="Search your Destination..."
          />
        </div>
      )}
      <div className="nav-right flex">
        <div className="hidden lg:flex mr-6">
          <ul className="lg:flex hidden">
            {navLinks.map((link, index) => (
              <NavLink
                to={link.path}
                key={index}
                className={`px-5 py-2 rounded-lg font-bold text-base hover:text-[#F9A51A] font-syne
                          ${darkLogo ? "text-black" : "text-white"} transition-all`}
              >
                {link.name}
              </NavLink>
            ))}
          </ul>
        </div>
        {user ? (
          <button
            onClick={handleLogOut}
            className="btn px-7 py-2 rounded-sm bg-[#F9A51A] hover:bg-white hover:border hover:border-[#F9A51A] text-black font-bold"
          >
            Log Out
          </button>
        ) : (
          <Link
            to={"/auth/login"}
            className="btn px-7 py-2 rounded-sm bg-[#F9A51A] hover:bg-white hover:border hover:border-[#F9A51A] text-black font-bold"
          >
            Login
          </Link>
        )}
      </div>
      <dialog
        id="my_modal_3"
        className="modal absolute left-32 top-24 rounded-sm"
      >
        <div className="modal-box pl-2 pr-8">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm btn-circle p-2 btn-ghost absolute right-4 top-3 font-semibold">
              ✕
            </button>
          </form>
          <ul className="flex flex-col lg:hidden space-y-3 my-6 ">
            {navLinks.map((link, index) => (
              <NavLink
                to={link.path}
                key={index}
                className={`px-5 py-2 rounded-lg font-bold text-base hover:text-[#F9A51A] font-syne
                          ${darkLogo ? "text-black" : "text-white"} transition-all`}
              >
                {link.name}
              </NavLink>
            ))}
          </ul>
        </div>
      </dialog>
    </nav>
  );
};

export default Navbar;
