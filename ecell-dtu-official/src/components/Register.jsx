"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Register() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        rollNo: '',
        motivation: '',
        corporateConnections: '',
        excitingDepartment: [],
        favoriteEntrepreneur: '',
    });

    const [warningMessage, setWarningMessage] = useState('');
    const [isButtonDisabled, setIsButtonDisabled] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false); // To track form submission
    const [countdown, setCountdown] = useState(5); // Countdown timer for redirection

    const API_URL = "https://sheetdb.io/api/v1/lghqf8h3hxpz2";

    // Regex pattern for validating roll number
    const rollNoPattern = /^\d{2}\/[a-zA-Z]{2}\/\d{3}$/;

    // Regex pattern for validating email
    const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    const phonePattern = /^\d{10}$/;

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (type === 'checkbox') {
            setFormData((prevData) => {
                const updatedSelection = checked
                    ? [...prevData.excitingDepartment, value]
                    : prevData.excitingDepartment.filter(item => item !== value);
                return { ...prevData, excitingDepartment: updatedSelection };
            });
        } else {
            setFormData((prevData) => ({
                ...prevData,
                [name]: value,
            }));
        }
    };

    // const validateRollNo = (rollNo) => rollNoPattern.test(rollNo);
    const validateEmail = (email) => emailPattern.test(email);
    const validatePhone = (phone) => phonePattern.test(phone);

    // Countdown effect
    useEffect(() => {
        let timer;
        if (isSubmitted && countdown > 0) {
            timer = setTimeout(() => {
                setCountdown((prevCount) => prevCount - 1);
            }, 1000);
        } else if (countdown === 0) {
            window.location.href = '/';
        }
        return () => clearTimeout(timer); // Cleanup the timer
    }, [isSubmitted, countdown]);

    const handleSubmit = (e) => {
        e.preventDefault();

        // // Validate roll number
        // if (!validateRollNo(formData.rollNo)) {
        //     setWarningMessage("Invalid Roll No format. Please use (2X/XX/XXX) pattern.");
        //     return;
        // }

        // Validate email
        if (!validateEmail(formData.email)) {
            setWarningMessage("Invalid email format. Please use xxx@gmail.com");
            return;
        }

        // Validate phone number
        if (!validatePhone(formData.phone)) {
            setWarningMessage("Invalid phone number format. Please use a 10-digit number.");
            return;
        }

        // Check if the email is already registered
        fetch(`https://sheetdb.io/api/v1/lghqf8h3hxpz2/search?Email=${formData.email}`)
            .then((response) => response.json())
            .then((data) => {
                if (data.length > 0) {
                    setWarningMessage("Email is already registered!");
                } else {
                    // Proceed with adding new data
                    fetch(API_URL, {
                        method: 'POST',
                        headers: {
                            'Accept': 'application/json',
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            data: [
                                {
                                    'Name': formData.name,
                                    'Phone': formData.phone,
                                    'Email': formData.email,
                                    'RollNo': formData.rollNo,
                                    'Motivation': formData.motivation,
                                    'CorporateConnections': formData.corporateConnections,
                                    'ExcitingDepartment': formData.excitingDepartment,
                                    'FavoriteEntrepreneur': formData.favoriteEntrepreneur,
                                },
                            ],
                        }),
                    })
                        .then((response) => response.json())
                        .then(() => {
                            setIsButtonDisabled(true); // Disable the button after successful registration
                            setIsSubmitted(true); // Trigger countdown and redirection
                        })
                        .catch((error) => {
                            console.error("Error posting data:", error);
                            setWarningMessage("An error occurred. Please try again.");
                        });
                }
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
                setWarningMessage("An error occurred. Please try again.");
            });
    };

    return (
        <>
            <div className="max-w-lg md:scale-125 md:mt-32 mx-auto w-screen justify-center p-6 bg-black text-white/90 rounded-3xl">
                <h2 className="reg text-4xl font-bold mb-[6vh] text-center drop-shadow-[0_4px_2px_rgba(155,155,155,0.5)] uppercase">
                    Registration Form
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4 mr-4 md:mr-0 reg rounded-3xl z-40 drop-shadow-[0_1px_1px_rgba(155,155,155,0.5)]">
                    <div>
                        <label htmlFor="name" className="block text-lg font-semibold m]  ">
                            Name *
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="mt-1 mr-[10vw] sm:mr-0 text-white block w-full bg-transparent md:px-3 py-2 border focus:text-white border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="phone" className="block text-lg font-semibold m]  ">
                            Phone No. *
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="mt-1 block w-full bg-transparent   text-white  px-3 py-2 focus:text-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-lg font-semibold ">
                            Email *
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="mt-1 block bg-transparent text-white focus:text-white w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                        />
                        <p className="text-sm text-gray-600 mt-1">Please use xxx@gmail.com format.</p>
                    </div>

                    <div>
                        <label htmlFor="rollNo" className="block text-lg font-semibold focus:bg-black">
                            Roll No. *
                        </label>
                        <input
                            type="text"
                            id="rollNo"
                            name="rollNo"
                            value={formData.rollNo}
                            onChange={handleChange}
                            className="mt-1 block bg-transparent   text-white w-full focus:text-white  px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            required
                        />
{/*                         <p className="text-sm text-gray-600 mt-1">(2X/XX/XXX)</p> */}
                    </div>

                    <div>
                        <label htmlFor="motivation" className="block text-lg font-semibold ">
                            What drives you to be a part of E-Cell
                            DTU? * (150 Minimum words)
                        </label>
                        <textarea
                            id="motivation"
                            name="motivation"
                            value={formData.motivation}
                            onChange={handleChange}
                            className="mt-1 block bg-transparent text-white focus:text-white  w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            rows="3"
                            required
                            minLength={150}
                        />
                    </div>

                    <div>
                        <label htmlFor="corporateConnections" className="block text-lg font-semibold">
                            Do you have any personal corporate
                            connections (Mention the name of the
                            company, if any)
                        </label>
                        <textarea
                            id="corporateConnections"
                            name="corporateConnections"
                            value={formData.corporateConnections}
                            onChange={handleChange}
                            className="mt-1 bg-transparent   text-white block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            rows="2"
                        />
                    </div>

                    <div>
                        <label className="text-lg font-semibold ">
                            Which department would excite you the most
                            to work for? (Select multiple) *
                        </label>
                        <div className="mt-1 flex flex-col space-y-2">
                            <label className="inline-flex items-center">
                                <input
                                    type="checkbox"
                                    name="excitingDepartment"
                                    value="Corporate"
                                    onChange={handleChange}
                                    className="form-checkbox h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                    required={formData.excitingDepartment.length === 0}
                                />
                                <span className="ml-2 text-white">Corporate</span>
                            </label>
                            <label className="inline-flex items-center">
                                <input
                                    type="checkbox"
                                    name="excitingDepartment"
                                    value="Speakers"
                                    onChange={handleChange}
                                    className="form-checkbox h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                    required={formData.excitingDepartment.length === 0}
                                />
                                <span className="ml-2 text-white">Speakers</span>
                            </label>
                            <label className="inline-flex items-center">
                                <input
                                    type="checkbox"
                                    name="excitingDepartment"
                                    value="Social and Visual Media"
                                    onChange={handleChange}
                                    className="form-checkbox h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                    required={formData.excitingDepartment.length === 0}
                                />
                                <span className="ml-2 text-white">Social and Visual Media</span>
                            </label>
                            <label className="inline-flex items-center">
                                <input
                                    type="checkbox"
                                    name="excitingDepartment"
                                    value="Technical"
                                    onChange={handleChange}
                                    className="form-checkbox h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                    required={formData.excitingDepartment.length === 0}
                                />
                                <span className="ml-2 text-white">Technical</span>
                            </label>
                            <label className="inline-flex items-center">
                                <input
                                    type="checkbox"
                                    name="excitingDepartment"
                                    value="Design and Content"
                                    onChange={handleChange}
                                    className="form-checkbox h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                    required={formData.excitingDepartment.length === 0}
                                />
                                <span className="ml-2 text-white">Design and Content</span>
                            </label>
                            <label className="inline-flex items-center">
                                <input
                                    type="checkbox"
                                    name="excitingDepartment"
                                    value="Business Development Wing"
                                    onChange={handleChange}
                                    className="form-checkbox h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                    required={formData.excitingDepartment.length === 0}
                                />
                                <span className="ml-2 text-white">Business Development Wing</span>
                            </label>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="favoriteEntrepreneur" className="block text-lg font-semibold ">
                            Who is your favorite entrepreneur and why? * 
                        </label>
                        <textarea
                            id="favoriteEntrepreneur"
                            name="favoriteEntrepreneur"
                            value={formData.favoriteEntrepreneur}
                            onChange={handleChange}
                            className="mt-1 bg-transparent text-white block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            rows="3"
                            required
                        />
                    </div>

                    {warningMessage && (
                        <div className="mt-4 text-red-500 font-bold">
                            {warningMessage}
                        </div>
                    )}

                    <button
                        type="submit"
                        className={`mt-4 w-full py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${isButtonDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                        disabled={isButtonDisabled}
                    >
                        Submit
                    </button>

                    {isSubmitted && (
                        <div className="mt-4 text-center">
                            <p className="text-white font-semibold">Form submitted successfully! Redirecting in {countdown} seconds...</p>
                        </div>
                    )}
                </form>
            </div>
        </>
    );
}
