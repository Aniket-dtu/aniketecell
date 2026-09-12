import React from 'react';
import Card from "./Card";

export default function Tech() {
    const VP = [
        {
            name: 'Siddharth', title: 'Vice President', instagram: 'https://www.instagram.com/hehehehsid?igsh=MW93aDl0aDhqdTlxOA==', linkedin: 'https://www.linkedin.com/in/siddtu?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/council/sidharth.png" },
        { name: 'Arnav Anand', title: 'Vice President', instagram: 'https://www.instagram.com/_arnav.anand?igsh=Z3c2aThxMXF5Mmx2', linkedin: 'https://www.linkedin.com/in/arnav-anand-135876155?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/council/Arnav.png" }
    ];
    const Pres = [
        { name: 'Shivesh Aditya Parashar ', title: 'President', instagram: 'https://www.instagram.com/shivesh_ap?igsh=dzk3bGllOWc3YTA=', linkedin: 'https://www.linkedin.com/in/shivesh-aditya-parashar-aa0bb8256?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/council/Shivesh.png" },
    ];
    const Tres = [
        { name: 'Sunny', title: 'Treasurer', instagram: 'https://www.instagram.com/rao_sunny._?igsh=MTRzZDZoaGU4ZmJtaw==', linkedin: 'https://www.linkedin.com/in/sunny-9', image: "/council/SUNNY.png" },
    ];
    const JointS = [
        { name: 'Samarth Kulshrestha', title: 'Joint Secretary', instagram: 'https://www.instagram.com/samarth0605?igsh=enN1NzR4b3VveXBw', linkedin: 'https://www.linkedin.com/in/samarth0605?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/council/Samarth.png" },
        { name: 'Khyati Tuli ', title: 'Joint Secretary ', instagram: 'https://www.instagram.com/khyatii_tuli?igsh=MWM3enJpc3k5NHRpNQ==', linkedin: 'https://www.linkedin.com/in/khyati-tuli-688900227?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/council/khyati.png" },
    ];//khysti kon hai
    const JointT = [
        { name: 'Satvik Sehgal ', title: 'Joint Treasurer', instagram: 'https://www.instagram.com/satviks_18?igsh=MWVzNnFrd3h3dW9wNg==', linkedin: 'https://www.linkedin.com/in/satvik-sehgal-07773b20b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/council/Satvik.png" },
    ];
    const GenS = [
        { name: 'Sarthak Rohilla ', title: 'General Secretary', instagram: 'https://www.instagram.com/sarthakrohilla_?igsh=MWdtZGlxaDY3NHY0cw==', linkedin: 'https://www.linkedin.com/in/sarthakrohilla15', image: "/council/Sarthak.png" },
        { name: 'Devayush Devandra', title: 'General Secretary', instagram: 'https://www.instagram.com/devayush10?igsh=MTFkYzNhcjVobjc0bg==', linkedin: 'https://www.linkedin.com/in/devayush10?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/council/Devayush.png" }
    ];
    const Crea = [
        { name: 'Honey Goyal', title: 'Creative Secretary ', instagram: 'https://www.instagram.com/_honeygoyal_/', linkedin: 'https://www.linkedin.com/in/honey-goyal-ab9b18245/', image: "/council/honey.png" },
    ];
    const Conv = [
        { name: 'Ayush Jain', title: 'Convenor ', instagram: 'https://www.instagram.com/ayush.jain2004?igsh=MmNsc2Q3ejlzeWhl&utm_source=qr', linkedin: 'http://linkedin.com/in/ayushjain38', image: "/council/ayush.png" }
    ];
    const Pr = [
        { name: 'Samarth Sai', title: 'PR and Outreach Head', instagram: 'https://www.instagram.com/_qsamarth/', linkedin: 'https://www.linkedin.com/in/samarth-sai-a10a50238/', image: "/council/Samarth_Sai.png" }
    ];
    const Dep = [
        { name: 'Ankit Garg', title: 'Director of Corporate', instagram: 'https://www.instagram.com/ankit.garg_19?utm_source=qr&igsh=MWk0Yjg3c3M5aDlkYw==', linkedin: 'https://www.linkedin.com/in/ankit-garg-564366260?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/council/Ankit.png" },
        { name: 'Aditya Chamoli', title: 'Director of Logistics ', instagram: 'https://www.instagram.com/aditya_cham0li?igsh=cXJpMzF5ajRxcGEx', linkedin: 'https://www.linkedin.com/in/aditya-chamoli-0737aa261?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/council/aditya.png" },
        { name: 'Dhananjay Virat', title: 'Director of Visual Media', instagram: 'https://www.instagram.com/dhananjayyyyyyyy?igsh=NjFvMjZ0bzFiaG1j&utm_source=qr', linkedin: 'https://www.linkedin.com/in/rishi-aryan-52969a213/', image: "/council/dhanajay.png" },
        { name: 'Rajshekhar Singh', title: 'Director of Technology ', instagram: 'https://www.instagram.com/rajkunx2?igsh=MWNwMDBpYWRqeXhqYw%3D%3D&utm_source=qr', linkedin: 'https://www.linkedin.com/in/rajshekhar-singh-312543251?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app', image: "/council/Rajshekhar_Singh.png" }
    ];

    return (
        <div className='bg-black pt-20 flex flex-col items-center w-full px-auto'>
            <h1 className='text-white text-3xl md:text-5xl font-semibold text-center my-12'>COUNCIL MEMBERS</h1>
            <div className='text-white w-full items-center px-auto text-xl md:mb-0 md:text-4xl font-semibold underline-offset-8 underline text-center mt-12 md:mt-24s'>President</div>
            <div className='flex flex-col md:flex-row w-full justify-around'>
                {Pres.map((person, index) => (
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
            <div className='text-white w-full items-center px-auto text-xl md:mb-0 md:text-4xl font-semibold underline-offset-8 underline text-center mt-12 md:mt-24s'>Vice Presidents</div>
            <div className='flex flex-col md:flex-row w-full justify-around'>
                {VP.map((person, index) => (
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
            <div className='text-white w-full items-center px-auto text-xl md:mb-0 md:text-4xl font-semibold underline-offset-8 underline text-center mt-12 md:mt-24s'>TREASURER</div>
            <div className='flex flex-col md:flex-row w-full justify-around'>
                {Tres.map((person, index) => (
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
            <div className='text-white w-full items-center px-auto text-xl md:mb-0 md:text-4xl font-semibold underline-offset-8 underline text-center mt-12 md:mt-24s'>GENERAL SECRETARIES</div>
            <div className='flex flex-col md:flex-row w-full justify-around'>
                {GenS.map((person, index) => (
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
            <div className='text-white w-full items-center px-auto text-xl md:mb-0 md:text-4xl font-semibold underline-offset-8 underline text-center mt-12 md:mt-24s'>JOINT TREASURER</div>
            <div className='flex flex-col md:flex-row w-full justify-around'>
                {JointT.map((person, index) => (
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
            <div className='text-white w-full items-center px-auto text-xl md:mb-0 md:text-4xl font-semibold underline-offset-8 underline text-center mt-12 md:mt-24s'>JOINT SECRETARIES</div>
            <div className='flex flex-col md:flex-row w-full justify-around'>
                {JointS.map((person, index) => (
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
            <div className='text-white w-full items-center px-auto text-xl md:mb-0 md:text-4xl font-semibold underline-offset-8 underline text-center mt-12 md:mt-24s'>CREATIVE SECRETARY</div>
            <div className='flex flex-col md:flex-row w-full justify-around'>
                {Crea.map((person, index) => (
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
            <div className='text-white w-full items-center px-auto text-xl md:mb-0 md:text-4xl font-semibold underline-offset-8 underline text-center mt-12 md:mt-24s'>PR and Outreach Head</div>
            <div className='flex flex-col md:flex-row w-full justify-around'>
                {Pr.map((person, index) => (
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
            <div className='text-white w-full items-center px-auto text-xl md:mb-0 md:text-4xl font-semibold underline-offset-8 underline text-center mt-12 md:mt-24s'>CONVENOR</div>
            <div className='flex flex-col md:flex-row w-full justify-around'>
                {Conv.map((person, index) => (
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
            <div className='text-white w-full items-center flex-wrap px-auto text-xl md:mb-0 md:text-4xl font-semibold underline-offset-8 underline text-center mt-12 md:mt-24s'>DEPARTMENT HEADS</div>
            <div className='flex flex-col md:flex-row w-full flex-wrap columns-2 justify-around'>
                {Dep.map((person, index) => (
                    <Card
                        key={index}
                        name={person.name}
                        title={person.title}
                        instagram={person.instagram}
                        linkedin={person.linkedin}
                        image={person.image}
                        className=""
                    />
                ))}

            </div>
        </div>
    );
}
