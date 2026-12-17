import React from "react";
import studentsData from "./data.json";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const CongratulationPage = () => {
  const half = Math.ceil(studentsData.length / 2);
  const firstHalf = studentsData.slice(0, half);
  const secondHalf = studentsData.slice(half);

  const renderTable = (rows) => (
    <div className="summit-glass rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#153B67]/60 border-b border-[#BFE8F2]/15 text-[#BFE8F2] uppercase text-xs font-space tracking-widest">
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Roll Number</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#BFE8F2]/10 font-inter text-sm sm:text-base">
            {rows.map((student, index) => (
              <tr
                key={index}
                className="hover:bg-[#153B67]/35 transition-colors"
              >
                <td className="px-5 py-3.5 font-medium text-[#F4F8FB]">
                  {student.Name}
                </td>
                <td className="px-5 py-3.5 text-[#6DD6E8] font-mono text-sm">
                  {student.RollNo}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#F4BD43]/35 bg-[#F4BD43]/15 text-xs font-space font-semibold tracking-[0.18em] uppercase text-[#F4BD43] mb-4">
            Recruitment Results
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-space text-[#F4F8FB] tracking-tight">
            Congratulations for Making It to E-CELL DTU!
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {renderTable(firstHalf)}
          {renderTable(secondHalf)}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CongratulationPage;
