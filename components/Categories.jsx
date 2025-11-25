import React from "react";
import Image from "next/image";

const Categories = () => {
  const data = [
    {
      name: "Dogs",
      image: "/images/dog.png",
    },
    {
      name: "Cats",
      image: "/images/cat.png",
    },
    {
      name: "Fish",
      image: "/images/fish.png",
    },
    {
      name: "Birds",
      image: "/images/birds.png",
    },
    {
      name: "Small pets",
      image: "/images/hasmstr.png",
    },
    {
      name: "Reptiles",
      image: "/images/reptiles.png",
    },
  ];

  return (
    <div className="w-full bg-[#fffaf5] py-16 px-4">
      <h1 className="text-3xl text-center text-[#02006B] font-bold mb-12">
        Categories
      </h1>
      <div className="max-w-7xl  mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8  ">
        {data.map((item, index) => (
          <div
            key={index}
            className="bg-[#fff0e1] rounded-3xl flex flex-col items-center py-8 px-6 shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-[#02006B] font-semibold text-lg mb-4 text-center">
              {item.name}
            </h2>
            <div className="relative w-24 h-24 sm:w-28 sm:h-28">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
