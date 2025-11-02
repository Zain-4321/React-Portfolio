// import React, { useState } from 'react'
// import pic from'./../../public/photo.avif'
// import { CiMenuBurger } from "react-icons/ci";
// import { MdClose } from "react-icons/md";



// export default function Navbar() {
//     const[menu,setMenu]=useState(false);
//     const navItems = [
//     {
//       id: 1,
//       text: "Home",
//     },
//     {
//       id: 2,
//       text: "About",
//     },
//     {
//       id: 3,
//       text: "Portfolio",
//     },
//     {
//       id: 4,
//       text: "Experiance",
//     },
//     {
//       id: 5,
//       text: "Contact",
//     },
//   ];
//   return (
//     <>
//     <div className='max-w-screen-2xl container mx-auto px-4 md:px-20 h-16 shadow-md fixed top-0 left-0 right-0'>
//         <div className='flex justify-between items-center h-16'>
//             <div className='flex space-x-2'>
//                 <img src={pic} className='w-12 h-12 rounded-full' alt="" />
//                 <h1 className='font-semibold text-xl cursor-pointer'>Zain <span className='text-green-500 text-2xl '>A</span><p className='text-sm'>Web Developer</p></h1>
//             </div> 
//             <div>
//                 <ul className='hidden md:flex space-x-8'>
//                     {navItems.map(({id,text})=>{
//                         return <li className='hover:scale-105 duration-200 cursor-pointer' key={id}>{text}</li>
//                     })}
//                 </ul>
//                 <div onClick={()=>setMenu(!menu)} className='md:hidden'>{menu?<MdClose size={24}/>:<CiMenuBurger size={24}/>}</div>

//             </div>
//         </div>
//         {/* Mobile device navigation */}
//         {menu &&( <div>
//             <ul className='md:hidden flex flex-col h-screen justify-center items-center text-2xl space-y-4 '>
//                    {navItems.map(({id,text})=>{
//                         return <li className='hover:scale-105 duration-200 cursor-pointer' key={id}>{text}</li>
//                     })}
//                 </ul>
//             </div> 
//         )

//         }

        
      
//     </div>
//     </>
//   )
// }


// import React, { useState } from "react";
// import pic from "../../public/photo.avif";
// import { AiOutlineMenu } from "react-icons/ai";
// import { IoCloseSharp } from "react-icons/io5";
// import { Link } from "react-scroll";
// function Navbar() {
//   const [menu, setMenu] = useState(false);
//   const navItems = [
//     {
//       id: 1,
//       text: "Home",
//     },
//     {
//       id: 2,
//       text: "About",
//     },
//     {
//       id: 3,
//       text: "Portfolio",
//     },
//     {
//       id: 4,
//       text: "Experiance",
//     },
//     {
//       id: 5,
//       text: "Contact",
//     },
//   ];
//   return (
//     <>
//       <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 h-16 shadow-md fixed top-0 left-0 right-0 z-50 bg-white">
//         <div className="flex justify-between items-center h-16">
//           <div className=" flex space-x-2">
//             <img src={pic} className="h-12 w-12 rounded-full" alt="" />
//             <h1 className="font-semibold text-xl cursor-pointer">
//               Akhi<span className="text-green-500 text-2xl">l</span>
//               <p className="text-sm">Web Developer</p>
//             </h1>
//           </div>
//           {/* desktop navbar */}
//           <div>
//             <ul className="hidden md:flex space-x-8">
//               {navItems.map(({ id, text }) => (
//                 <li
//                   className="hover:scale-105 duration-200 cursor-pointer"
//                   key={id}
//                 >
//                   <Link
//                     to={text}
//                     smooth={true}
//                     duration={500}
//                     offset={-70}
//                     activeClass="active"
//                   >
//                     {text}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//             <div onClick={() => setMenu(!menu)} className="md:hidden">
//               {menu ? <IoCloseSharp size={24} /> : <AiOutlineMenu size={24} />}
//             </div>
//           </div>
//         </div>
//         {/* mobile navbar */}
//         {menu && (
//           <div className="bg-white">
//             <ul className="md:hidden flex flex-col h-screen items-center justify-center space-y-3 text-xl ">
//               {navItems.map(({ id, text }) => (
//                 <li
//                   className="hover:scale-105 duration-200 font-semibold cursor-pointer"
//                   key={id}
//                 >
//                   <Link
//                     onClick={() => setMenu(!menu)}
//                     to={text}
//                     smooth={true}
//                     duration={500}
//                     offset={-70}
//                     activeClass="active"
//                   >
//                     {text}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// export default Navbar;




import React, { useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-scroll";
import pic from "../../public/photo.avif";

function Navbar() {
  const [menu, setMenu] = useState(false);

  const navItems = [
    { id: 1, text: "Home" },
    { id: 2, text: "About" },
    { id: 3, text: "Portfolio" },
    { id: 4, text: "Experiance" },
    { id: 5, text: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-md">
      <div className="max-w-screen-2xl mx-auto px-6 md:px-20 h-16 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img src={pic} className="h-12 w-12 rounded-full" alt="profile" />
          <div>
            <h1 className="font-bold text-xl text-gray-800 cursor-pointer">
              Zain<span className="text-green-500 text-2xl">A</span>
            </h1>
            <p className="text-sm text-gray-500 -mt-1">Web Developer</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-semibold text-gray-700">
          {navItems.map(({ id, text }) => (
            <li key={id}>
              <Link
                to={text}
                smooth={true}
                duration={500}
                offset={-70}
                spy={true}
                activeClass="text-blue-500 font-bold border-b-2 border-blue-500"
                className="hover:text-blue-500 cursor-pointer transition-colors duration-300"
              >
                {text}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Icon */}
        <div
          onClick={() => setMenu(!menu)}
          className="md:hidden text-gray-700 cursor-pointer"
        >
          {menu ? <IoCloseSharp size={26} /> : <AiOutlineMenu size={26} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {menu && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-200">
          <ul className="flex flex-col items-center py-6 space-y-5 font-semibold text-gray-700 text-lg">
            {navItems.map(({ id, text }) => (
              <li key={id}>
                <Link
                  onClick={() => setMenu(false)}
                  to={text}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  spy={true}
                  className="hover:text-blue-500 transition-colors duration-300"
                >
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;














