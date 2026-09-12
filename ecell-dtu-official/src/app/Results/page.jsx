import React from 'react';
// Import JSON data
import studentsData from './data.json';
import Navbar from "../../components/Navbar"
import Footer from "../../components/Footer"

const CongratulationPage = () => {
    // Split data into two equal parts for large screens
    const half = Math.ceil(studentsData.length / 2);
    const firstHalf = studentsData.slice(0, half);
    const secondHalf = studentsData.slice(half);

    return (
        <>
            <Navbar />
            <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 mt-6 md:mt-16 mb-12">
                <div className="text-white p-8 w-full max-w-6xl">
                    <h1 className="text-3xl md:text-5xl font-bold text-center mb-8 font-Poppins">
                        Congratulations for Making It to E-CELL DTU!
                    </h1>

                    {/* Responsive grid: 1 column on small screens, 2 columns on large screens */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* First column for the first half of the data */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-gray-400 uppercase text-sm tracking-wider">
                                        <th className="px-4 py-2 font-NunitoSans">Name</th>
                                        <th className="px-4 py-2 font-NunitoSans">Roll Number</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {firstHalf.map((student, index) => (
                                        <tr key={index} className="border-b border-gray-600 last:border-none">
                                            <td className="px-4 py-3">{student.Name}</td>
                                            <td className="px-4 py-3">{student.RollNo}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Second column for the second half of the data */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-gray-400 uppercase text-sm tracking-wider">
                                        <th className="px-4 py-2 font-NunitoSans">Name</th>
                                        <th className="px-4 py-2 font-NunitoSans">Roll Number</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {secondHalf.map((student, index) => (
                                        <tr key={index} className="border-b border-gray-600 last:border-none">
                                            <td className="px-4 py-3">{student.Name}</td>
                                            <td className="px-4 py-3">{student.RollNo}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>

    );
};

export default CongratulationPage;
