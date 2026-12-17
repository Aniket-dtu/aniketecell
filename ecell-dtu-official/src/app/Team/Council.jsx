import React from "react";
import Card from "./Card";

export default function Tech() {
  const VP = [
    {
      name: "Siddharth",
      title: "Vice President",
      instagram: "https://www.instagram.com/hehehehsid?igsh=MW93aDl0aDhqdTlxOA==",
      linkedin:
        "https://www.linkedin.com/in/siddtu?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      image: "/council/sidharth.png",
    },
    {
      name: "Arnav Anand",
      title: "Vice President",
      instagram: "https://www.instagram.com/_arnav.anand?igsh=Z3c2aThxMXF5Mmx2",
      linkedin:
        "https://www.linkedin.com/in/arnav-anand-135876155?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      image: "/council/Arnav.png",
    },
  ];
  const Pres = [
    {
      name: "Shivesh Aditya Parashar ",
      title: "President",
      instagram: "https://www.instagram.com/shivesh_ap?igsh=dzk3bGllOWc3YTA=",
      linkedin:
        "https://www.linkedin.com/in/shivesh-aditya-parashar-aa0bb8256?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      image: "/council/Shivesh.png",
    },
  ];
  const Tres = [
    {
      name: "Sunny",
      title: "Treasurer",
      instagram: "https://www.instagram.com/rao_sunny._?igsh=MTRzZDZoaGU4ZmJtaw==",
      linkedin: "https://www.linkedin.com/in/sunny-9",
      image: "/council/SUNNY.png",
    },
  ];
  const JointS = [
    {
      name: "Samarth Kulshrestha",
      title: "Joint Secretary",
      instagram: "https://www.instagram.com/samarth0605?igsh=enN1NzR4b3VveXBw",
      linkedin:
        "https://www.linkedin.com/in/samarth0605?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      image: "/council/Samarth.png",
    },
    {
      name: "Khyati Tuli ",
      title: "Joint Secretary ",
      instagram: "https://www.instagram.com/khyatii_tuli?igsh=MWM3enJpc3k5NHRpNQ==",
      linkedin:
        "https://www.linkedin.com/in/khyati-tuli-688900227?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      image: "/council/khyati.png",
    },
  ];
  const JointT = [
    {
      name: "Satvik Sehgal ",
      title: "Joint Treasurer",
      instagram: "https://www.instagram.com/satviks_18?igsh=MWVzNnFrd3h3dW9wNg==",
      linkedin:
        "https://www.linkedin.com/in/satvik-sehgal-07773b20b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      image: "/council/Satvik.png",
    },
  ];
  const GenS = [
    {
      name: "Sarthak Rohilla ",
      title: "General Secretary",
      instagram: "https://www.instagram.com/sarthakrohilla_?igsh=MWdtZGlxaDY3NHY0cw==",
      linkedin: "https://www.linkedin.com/in/sarthakrohilla15",
      image: "/council/Sarthak.png",
    },
    {
      name: "Devayush Devandra",
      title: "General Secretary",
      instagram: "https://www.instagram.com/devayush10?igsh=MTFkYzNhcjVobjc0bg==",
      linkedin:
        "https://www.linkedin.com/in/devayush10?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      image: "/council/Devayush.png",
    },
  ];
  const Crea = [
    {
      name: "Honey Goyal",
      title: "Creative Secretary ",
      instagram: "https://www.instagram.com/_honeygoyal_/",
      linkedin: "https://www.linkedin.com/in/honey-goyal-ab9b18245/",
      image: "/council/honey.png",
    },
  ];
  const Conv = [
    {
      name: "Ayush Jain",
      title: "Convenor ",
      instagram: "https://www.instagram.com/ayush.jain2004?igsh=MmNsc2Q3ejlzeWhl&utm_source=qr",
      linkedin: "http://linkedin.com/in/ayushjain38",
      image: "/council/ayush.png",
    },
  ];
  const Pr = [
    {
      name: "Samarth Sai",
      title: "PR and Outreach Head",
      instagram: "https://www.instagram.com/_qsamarth/",
      linkedin: "https://www.linkedin.com/in/samarth-sai-a10a50238/",
      image: "/council/Samarth_Sai.png",
    },
  ];
  const Dep = [
    {
      name: "Ankit Garg",
      title: "Director of Corporate",
      instagram: "https://www.instagram.com/ankit.garg_19?utm_source=qr&igsh=MWk0Yjg3c3M5aDlkYw==",
      linkedin:
        "https://www.linkedin.com/in/ankit-garg-564366260?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      image: "/council/Ankit.png",
    },
    {
      name: "Aditya Chamoli",
      title: "Director of Logistics ",
      instagram: "https://www.instagram.com/aditya_cham0li?igsh=cXJpMzF5ajRxcGEx",
      linkedin:
        "https://www.linkedin.com/in/aditya-chamoli-0737aa261?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      image: "/council/aditya.png",
    },
    {
      name: "Dhananjay Virat",
      title: "Director of Visual Media",
      instagram: "https://www.instagram.com/dhananjayyyyyyyy?igsh=NjFvMjZ0bzFiaG1j&utm_source=qr",
      linkedin: "https://www.linkedin.com/in/rishi-aryan-52969a213/",
      image: "/council/dhanajay.png",
    },
    {
      name: "Rajshekhar Singh",
      title: "Director of Technology ",
      instagram: "https://www.instagram.com/rajkunx2?igsh=MWNwMDBpYWRqeXhqYw%3D%3D&utm_source=qr",
      linkedin:
        "https://www.linkedin.com/in/rajshekhar-singh-312543251?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      image: "/council/Rajshekhar_Singh.png",
    },
  ];

  const groups = [
    { label: "President", members: Pres },
    { label: "Vice Presidents", members: VP },
    { label: "TREASURER", members: Tres },
    { label: "GENERAL SECRETARIES", members: GenS },
    { label: "JOINT TREASURER", members: JointT },
    { label: "JOINT SECRETARIES", members: JointS },
    { label: "CREATIVE SECRETARY", members: Crea },
    { label: "PR and Outreach Head", members: Pr },
    { label: "CONVENOR", members: Conv },
    { label: "DEPARTMENT HEADS", members: Dep },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col items-center w-full space-y-16">
      <h2 className="text-[#F4F8FB] text-3xl md:text-5xl font-bold font-space text-center tracking-tight">
        COUNCIL MEMBERS
      </h2>

      {groups.map((group) => (
        <section key={group.label} className="w-full flex flex-col items-center space-y-8">
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-[#BFE8F2] text-xl md:text-3xl font-semibold font-space uppercase tracking-wider text-center">
              {group.label}
            </h3>
            <span className="h-0.5 w-16 bg-gradient-to-r from-[#6DD6E8] to-[#F4BD43] rounded-full" />
          </div>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 w-full">
            {group.members.map((person, index) => (
              <Card
                key={index}
                name={person.name}
                title={person.title}
                instagram={person.instagram}
                linkedin={person.linkedin}
                image={person.image}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
