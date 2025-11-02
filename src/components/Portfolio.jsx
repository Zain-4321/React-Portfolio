// import React from "react";
// import javascript from "../../public/javascript.png";
// import python from "../../public/python.webp";
// import mongoDB from "../../public/mongodb.jpg";
// import express from "../../public/express.png";
// import reactjs from "../../public/reactjs.png";
// import nodejs from "../../public/node.png";
// function Portfolio() {
//   const cardItem = [
//     {
//       id: 1,
//       logo: mongoDB,
//       name: "MongoDB",
//     },
//     {
//       id: 2,
//       logo: express,
//       name: "Express",
//     },
//     {
//       id: 3,
//       logo: reactjs,
//       name: "ReactJS",
//     },
//     {
//       id: 4,
//       logo: nodejs,
//       name: "NodeJS",
//     },
//     {
//       id: 5,
//       logo: python,
//       name: "Python",
//     },
//     {
//       id: 6,
//       logo: javascript,
//       name: "JavaScript",
//     },
//   ];
//   return (
//     <div
//       name="Portfolio"
//       className="max-w-screen-2xl container mx-auto px-4 md:px-20 mt-10"
//     >
//       <div>
//         <h1 className="text-3xl font-bold mb-5">PortFolio</h1>
//         <span className=" underline font-semibold">Featured Projects</span>
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-3 my-5">
//           {cardItem.map(({ id, logo, name }) => (
//             <div
//               className="md:w-[300px] md:h-[300px] border-[2px] rounded-lg shadow-lg p-1 cursor-pointer hover:scale-110 duration-300"
//               key={id}
//             >
//               <img
//                 src={logo}
//                 className="w-[120px] h-[120px] p-1 rounded-full border-[2px]"
//                 alt=""
//               />
//               <div>
//                 <div className="px-2 font-bold text-xl mb-2">{name}</div>
//                 <p className="px-2 text-gray-700">
//                   Lorem ipsum, dolor sit amet consectetur adipisicing elit.
//                 </p>
//               </div>
//               <div className=" px-6 py-4 space-x-3 justify-around">
//                 <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded">
//                   Video
//                 </button>
//                 <button className="bg-green-500 hover:bg-green-700 text-white font-bold px-4 py-2 rounded">
//                   Source code
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Portfolio;

import React from "react";
import javascript from "../../public/javascript.png";
import python from "../../public/python.webp";
import mongoDB from "../../public/mongodb.jpg";
import express from "../../public/express.png";
import reactjs from "../../public/reactjs.png";
import nodejs from "../../public/node.png";

function Portfolio() {
  const cardItem = [
    { id: 1, logo: mongoDB, name: "MongoDB" },
    { id: 2, logo: express, name: "Express" },
    { id: 3, logo: reactjs, name: "ReactJS" },
    { id: 4, logo: nodejs, name: "NodeJS" },
    { id: 5, logo: python, name: "Python" },
    { id: 6, logo: javascript, name: "JavaScript" },
  ];

  return (
    <div
      name="Portfolio"
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 px-6 py-20 flex flex-col items-center"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          My <span className="text-blue-600">Portfolio</span>
        </h1>
        <p className="text-gray-500 text-lg">
          Here are some of the technologies and tools I work with 🚀
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
        {cardItem.map(({ id, logo, name }) => (
          <div
            key={id}
            className="relative bg-white/60 backdrop-blur-md shadow-lg border border-gray-200 rounded-2xl p-6 flex flex-col items-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
          >
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-blue-500/30 shadow-inner">
              <img
                src={logo}
                alt={name}
                className="w-full h-full object-cover transform hover:scale-110 transition duration-500"
              />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mt-4">
              {name}
            </h2>
            <p className="text-gray-500 text-center mt-2 px-2">
              A key technology that I use to build fast, scalable, and modern
              web applications.
            </p>

            <div className="flex gap-4 mt-5">
              <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold px-5 py-2 rounded-xl shadow-md hover:scale-105 transition-all">
                🎥 Video
              </button>
              <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold px-5 py-2 rounded-xl shadow-md hover:scale-105 transition-all">
                💻 Source
              </button>
            </div>

            {/* glow animation */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400/10 to-indigo-400/10 opacity-0 hover:opacity-100 blur-2xl transition-all"></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;
