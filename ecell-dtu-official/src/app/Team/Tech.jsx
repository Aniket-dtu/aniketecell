import React from "react";
import Card from "./PatCard";

export default function Tech() {
  const Faculty = [
    { name: "Prof Manish", title: "Faculty Advisor", image: "/images/manish.png" },
  ];
  const Co = [
    { name: "Dr. Anup Mandpura", title: "Co-Faculty Advisor", image: "/images/sanjay.png" },
    { name: "Prof. Sanjay Patidar", title: "Co-Faculty Advisor", image: "/images/anup.png" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col items-center w-full space-y-12">
      <h2 className="text-[#F4F8FB] text-3xl md:text-5xl font-bold font-space text-center tracking-tight">
        OUR PATRONAGE
      </h2>
      <div className="flex flex-wrap justify-center gap-8 w-full">
        {Faculty.map((person, index) => (
          <Card key={index} name={person.name} title={person.title} image={person.image} />
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-8 w-full">
        {Co.map((person, index) => (
          <Card key={index} name={person.name} title={person.title} image={person.image} />
        ))}
      </div>
    </div>
  );
}
