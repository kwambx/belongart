import { Link } from "react-router";

function Footer() {
  return (
    <div className="px-20 bg-gray-100">
      <p className="font-bold text-3xl my-2">navigate</p>
      <ul className="flex flex-col space-x-6 text-gray-700 font-bold gap-2 ">
        <li>
          <Link to="/"className="hover:text-green-600"> Portfolio</Link>
        </li>
        <li >
          <Link to ="/about"className="hover:text-green-600">About</Link>
            
         
        </li>
        <li>
          <Link to="/contactPage" className="hover:text-green-600">
            Contact
          </Link>
        </li>
        <li>
          <Link to="/singleArt" className="hover:text-green-600">
            Artist Bio
          </Link>
        </li>
        <li>
          <Link to="/studio" className="hover:text-green-600">
            BelongArtStudio
          </Link>
          </li>
      </ul>

      <div className=" items-center">
        <input
          type="search"
          placeholder="Enter your email"
          className="  bg-white rounded-3xl w-[15%]  text-sm  my-4 border border-black-300 p-4  shadow-xl "
        />

        <button className="bg-black text-white text-xl rounded-3xl px-10 py-4 mx-2 cursor-pointer">
          subscribe
        </button>
      </div>
    </div>
  );
}
export default Footer;
