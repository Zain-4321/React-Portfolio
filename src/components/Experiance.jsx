// import React from "react";
// import html from "../../../public/html.png";
// import css from "../../../public/css.jpg";
// import python from "../../../public/python.png";
// import javascript from "../../../public/javascript.png";
// import oracle from "../../../public/oracle.png";
// import spring from "../../../public/spring.png";
// import springBoot from "../../../public/springBoot.jpg";
// function Experiance() {
//   const cardItem = [
//     {
//       id: 1,
//       logo: html,
//       name: "MongoDB",
//     },
//     {
//       id: 2,
//       logo: css,
//       name: "CSS",
//     },
//     {
//       id: 3,
//       logo: python,
//       name: "Python",
//     },
//     {
//       id: 4,
//       logo: javascript,
//       name: "JavaScript",
//     },
//     {
//       id: 5,
//       logo: oracle,
//       name: "Oracle",
//     },
//     {
//       id: 6,
//       logo: spring,
//       name: "Spring",
//     },
//     {
//       id: 7,
//       logo: springBoot,
//       name: "Spring Boot",
//     },
//   ];
//   return (
//     <div
//       name="Experiance"
//       className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16"
//     >
//       <div>
//         <h1 className="text-3xl font-bold mb-5">Experiance</h1>
//         <p className="  ">
//           I've more than 2 years of experiance in below technologies.
//         </p>
//         <div className="grid grid-cols-2 md:grid-cols-5 gap-7 my-3">
//           {cardItem.map(({ id, logo, name }) => (
//             <div
//               className=" flex flex-col items-center justify-center border-[2px] rounded-full md:w-[200px] md:h-[200px] shadow-md p-1 cursor-pointer hover:scale-110 duration-300"
//               key={id}
//             >
//               <img src={logo} className="w-[150px] rounded-full" alt="" />
//               <div>
//                 <div className="">{name}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Experiance;
import React from "react";

function Experiance() {
  const cardItem = [
    { id: 1, logo: "/html.png", name: "HTML" },
    { id: 2, logo: "/css.jpg", name: "CSS" },
    { id: 3, logo: "/python.webp", name: "Python" },
    { id: 4, logo: "/javascript.png", name: "JavaScript" },
    { id: 5, logo: "/oracle.png", name: "Oracle" },
    { id: 6, logo: "/reactjs.png", name: "React Js" },
    { id: 7, logo: "/node.png", name: "Node Js" },
  ];

  return (
    <section
      name="Experiance"
      className="max-w-screen-2xl mx-auto px-5 md:px-16 py-20 bg-white text-gray-800"
    >
      {/* Header */}
      <div className="text-left mb-14">
        <h1 className="text-4xl md:text-5xl font-extrabold text-black mb-4">
          Experience
        </h1>
        <p className="text-gray-600 text-lg md:w-3/4">
          I&apos;ve gained hands-on experience working with modern frontend and backend
          technologies. Below are the tools and frameworks I love to use.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 place-items-center">
        {cardItem.map(({ id, logo, name }) => (
          <div
            key={id}
            className="group w-36 h-36 md:w-48 md:h-48 bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-lg hover:border-blue-400 transition-all duration-300 flex flex-col items-center justify-center"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 p-[2px] group-hover:scale-110 transition-transform duration-300">
              <div className="bg-white w-full h-full rounded-full flex items-center justify-center">
                <img
                  src={logo}
                  alt={name}
                  className="w-12 h-12 md:w-16 md:h-16 object-contain"
                />
              </div>
            </div>
            <p className="mt-3 text-sm md:text-base font-semibold text-gray-700 group-hover:text-blue-600 transition-colors duration-300">
              {name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experiance;
