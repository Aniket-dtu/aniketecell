import React from 'react';
import Card from "./Card";

export default function Tech() {
    const VP = [
        { name: 'Akash Jindal', title: 'Vice President', instagram: 'https://www.instagram.com/akash_jindal_/', linkedin: 'https://www.linkedin.com/in/akash-jindal-/', image: "/team/akash.png" },
        { name: 'Utkarsh Roy', title: 'Vice President', instagram: 'https://instagram.com/roy.__.x?igshid=NzZlODBkYWE4Ng==', linkedin: 'https://www.linkedin.com/in/utkarsh-roy-27145a22b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/team/utkarshroy.png" }
    ];
    const Pres = [
        { name: 'Madhav Aggarwal', title: 'President', instagram: 'www.instagram.com/_madhavaggarwal', linkedin: 'https://www.linkedin.com/in/madhavaggarwal1', image: "/team/madhav.png" },
    ];
    const Tres = [
        { name: 'Kartik Chhabra', title: 'Treasurer', instagram: 'https://instagram.com/7kartikkk?igshid=YzAwZjE1ZTI0Zg%3D%3D&utm_source=qr', linkedin: 'https://www.linkedin.com/in/kartik-chhabra-45b95625a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app', image: "/team/kartik.png" },
    ];
    const JointS = [
        { name: 'Ansh Araya Dhama', title: 'Joint Secretary', instagram: 'https://www.instagram.com/ansharyadhama/', linkedin: 'http://www.linkedin.com/in/ansharayadhama', image: "/team/ansh.png" },
        { name: 'Apara Maity ', title: 'Joint Secretary ', instagram: 'https://www.instagram.com/aparamaity/', linkedin: 'https://www.linkedin.com/in/apara-maity-aa8346231?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app', image: "https://i.postimg.cc/TP9KVMMP/apara.png" },
    ];
    const JointT = [
        { name: 'Vedant Gupta', title: 'Joint Treasurer', instagram: 'https://www.instagram.com/hunterwr4ith/', linkedin: 'https://www.linkedin.com/in/vedant-gupta-1426b7228/', image: "/team/vedant.png" },
    ];
    const GenS = [
        { name: 'Harshvardhan Singh ', title: 'General Secretary', instagram: 'https://instagram.com/harshvvss?igshid=NGVhN2U2NjQ0Yg==', linkedin: 'https://www.linkedin.com/in/harshv-s?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/team/harsh.png" },
    ];
    const Crea = [
        { name: 'Samridhi Nandwani', title: 'Creative Secretary ', instagram: 'https://instagram.com/samridhinandwani?', linkedin: 'https://www.linkedin.com/in/samridhi-nandwani-6007091a2', image: "/team/samridhi.png" },
    ];
    const Conv = [
        { name: 'Anshul', title: 'Convenor ', instagram: 'https://instagram.com/asb._.2?igshid=NzZlODBkYWE4Ng==', linkedin: 'https://www.linkedin.com/in/anshul-s-bansal-299628222?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/team/anshul.png" },
        { name: 'Manit Aggarwal', title: 'Convenor', instagram: 'https://instagram.com/manit.aggarwal?igshid=NGVhN2U2NjQ0Yg==', linkedin: 'https://www.linkedin.com/in/manit-aggarwal-4b7037226?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/team/manit.png" },
    ];
    const Dep = [
        { name: 'Rishabh Chandra', title: 'Director of Corporate', instagram: 'https://instagram.com/rishabhchandra1912?igshid=NzZlODBkYWE4Ng==', linkedin: 'https://www.linkedin.com/in/rishabh-chandra-aeb5381912?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', image: "/team/rishab.png" },
        { name: 'Utkarsh Sharma', title: 'Director of Logistics ', instagram: 'https://instagram.com/utkarsh.s28?igshid=NzZlODBkYWE4Ng==', linkedin: 'www.linkedin.com/in/utkarsh-sharma-a4aa6922a', image: "/team/utkarsh.png" },
        { name: 'Saahas Sharma (Tinu)', title: 'Director of Logistics', instagram: 'https://instagram.com/tinu_17.03/', linkedin: 'https://www.linkedin.com/in/rishi-aryan-52969a213/', image: "https://i.postimg.cc/BQSNGsNq/sahaas.png" },
        { name: 'Rishi Aryan', title: 'Director Of Photogrpahy', instagram: 'https://www.instagram.com/_rishi_aryan_/', linkedin: 'https://www.linkedin.com/in/rishi-aryan-52969a213/', image: "/team/rishi.png" },
        { name: 'Gautam Prakash', title: 'Director Of Corporate', instagram: 'https://www.instagram.com/gautam_prakash111/', linkedin: 'https://www.linkedin.com/in/gautam2003/', image: "/team/gautam.png" },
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
            <div className='text-white w-full items-center px-auto text-xl md:mb-0 md:text-4xl font-semibold underline-offset-8 underline text-center mt-12 md:mt-24s'>CONVENORS</div>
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
            <div className='flex flex-col md:flex-row w-full flex-wrap justify-around'>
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
