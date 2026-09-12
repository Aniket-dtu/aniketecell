import React from 'react';
import Card from "./PatCard";

export default function Tech() {
    const Faculty = [
        { name: 'Prof Manish', title: 'Faculty Advisor', image: "/images/Manish.png" },
    ];
    const Co = [
        { name: 'Dr. Anup Mandpura', title: 'Co-Faculty Advisor', image: "/images/Sanjay.png" },
        { name: 'Prof. Sanjay Patidar', title: 'Co-Faculty Advisor', image: "/images/Anup.png" },
    ];



    return (
        <div className='bg-black'>
            <h1 className='text-white text-4xl md:text-5xl font-semibold font-Poppins text-center pb-12 pt-32 bg-black'>OUR PATRONAGE</h1>
            <div className='flex flex-col md:flex-row w-full justify-around'>
                {Faculty.map((person, index) => (
                    <Card
                        key={index}
                        name={person.name}
                        title={person.title}
                        image={person.image}
                    />
                ))}

            </div>
            <div className='flex flex-col md:flex-row w-full justify-around'>
                {Co.map((person, index) => (
                    <Card
                        key={index}
                        name={person.name}
                        title={person.title}
                        image={person.image}
                    />
                ))}

            </div>
        </div>
    );
}
