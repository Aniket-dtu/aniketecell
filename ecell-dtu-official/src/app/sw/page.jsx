'use client';
import { useState } from "react";
import axios from "axios";
import Script from "next/script";

const BookingForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        college: "",
        city: "",
        gender: "",
        contact: "",
        email: "",
        team: "",
        confirmEmail: "",
    });
    const [coupon, setCoupon] = useState("");
    const [amount, setAmount] = useState(699);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleCouponApply = () => {
        if (coupon === "ECELL25") {
            setAmount(499);
            alert("Coupon Applied! Amount reduced to ₹499");
        } else {
            alert("Invalid Coupon Code");
        }
    };

    const handleSubmit = async () => {
        if (formData.email !== formData.confirmEmail) {
            alert("Emails do not match. Please try again.");
            return;
        }
        try {
            const response = await axios.post("https://ecell-orcin.vercel.app/startup/", formData);
            alert("Your registration is successful");
        } catch (error) {
            alert("Something went wrong");
        }
    };

    const paymentHandler = async (e) => {
        e.preventDefault();
        const currency = "INR";

        const response = await axios.post("https://ecell-orcin.vercel.app/payment/", {
            amount: amount * 100,
            receipt: "AAyu9414",
            currency,
        });

        const { id: orderId } = response.data;

        const options = {
            key: "rzp_live_Kz0ka8aJYIo4Fc",
            amount: amount * 100,
            currency,
            name: "E-Cell DTU",
            description: "Test Transaction",
            image: "https://example.com/your_logo",
            order_id: orderId,
            handler: async function (response) {
                const verificationResponse = await axios.post(
                    "https://ecell-orcin.vercel.app/payment/verification",
                    {
                        paymentResponse: response,
                    }
                );
                if (verificationResponse.data.msg === "success") {
                    alert("Payment Successful");
                    await handleSubmit();
                    setTimeout(() => {
                        window.location.href = "/";
                    }, 3000);
                } else {
                    alert("Payment Verification Failed");
                }
            },
            prefill: {
                name: formData.name,
                email: formData.email,
                contact: formData.contact,
            },
            notes: {
                address: formData.city,
            },
            theme: {
                color: "#1f2937",
            },
        };

        const rzp1 = new window.Razorpay(options);
        rzp1.open();
    };

    return (
        <>
            return (
            <>
                <div className="max-w-3xl mx-auto p-6 shadow-lg text-white font-OpenSans rounded-2xl mt-12">
                    <div className="text-center mb-10 leading-snug text-2xl md:text-4xl ">
                        <h1 className="font-extrabold ">Registration form for</h1>
                        <h2 className="font-semibold text-violet-400  mt-2"> Techstars - Startup Weekend</h2>
                        <h3 className="font-medium mt-1">by E-Cell DTU</h3>
                    </div>
                    <form onSubmit={paymentHandler}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { name: "name", type: "text" },
                                { name: "college", type: "text" },
                                { name: "city", type: "text" },
                                { name: "contact", type: "text" },
                                { name: "team", type: "text" },
                                { name: "email", type: "email" },
                                { name: "confirmEmail", type: "email" },
                            ].map(({ name, type }) => (
                                <div key={name}>
                                    <label className="block text-base font-semibold mb-1 capitalize">{name.replace(/([A-Z])/g, ' $1')}</label>
                                    <input
                                        type={type}
                                        name={name}
                                        value={formData[name]}
                                        onChange={handleChange}
                                        className="w-full p-3 bg-gray-900/60 text-white border border-gray-700 rounded-xl text-sm md:text-base"
                                        required
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="mt-4">
                            <label className="block text-base font-semibold mb-1">Gender</label>
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                                className="w-full p-3 bg-gray-900/60 text-white border border-gray-700 rounded-xl text-sm md:text-base"
                                required
                            >
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                        <div className="mt-4">
                            <label className="block text-base font-semibold mb-1">Coupon Code</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={coupon}
                                    onChange={(e) => setCoupon(e.target.value)}
                                    className="w-full p-3 bg-gray-900/60 text-white border border-gray-700 rounded-xl text-sm md:text-base"
                                    placeholder="Enter coupon code"
                                />
                                <button
                                    type="button"
                                    onClick={handleCouponApply}
                                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-sm md:text-base"
                                >
                                    Apply
                                </button>
                            </div>
                        </div>
                        <div className="mt-6 text-lg font-bold">Total Amount: ₹{amount}</div>
                        <button
                            type="submit"
                            className="w-full py-3 mt-6 bg-violet-600 hover:bg-violet-700 text-white font-bold text-base md:text-lg rounded-xl"
                        >
                            Submit
                        </button>
                    </form>

                    {/* Terms & Conditions Section */}
                    <div className="mt-12 bg-gray-900 p-6 rounded-xl text-sm md:text-base leading-relaxed">
                        <h2 className="text-xl font-bold mb-4 text-center">Terms & Conditions</h2>
                        <p className="mb-4">
                            Welcome to the Startup Weekend by E-Cell DTU 2025 accommodation services. By proceeding with the booking, you agree to the following terms and conditions:
                        </p>

                        <ol className="list-decimal pl-6 space-y-3">
                            <li>
                                <strong>Payment Policy:</strong> All payments made for accommodation during Startup Weekend 2025 are strictly non-refundable.
                            </li>
                            <li>
                                <strong>Booking Confirmation:</strong> Your booking will only be confirmed upon full payment. Retain the payment receipt for verification.
                            </li>
                            <li>
                                <strong>Code of Conduct:</strong> Attendees must maintain decorum. Misconduct may result in removal without refund.
                            </li>
                            <li>
                                <strong>Liability:</strong> Organizers are not liable for any lost, stolen, or damaged belongings.
                            </li>
                            <li>
                                <strong>Amendments to Terms:</strong> Organizers may amend terms at any time. Stay updated with changes.
                            </li>
                            <li>
                                <strong>Health and Safety:</strong> Attendees must comply with all venue protocols. Non-compliance may lead to penalties.
                            </li>
                            <li>
                                <strong>Contact Information:</strong> For queries, email us at <a href="mailto:ecelldtu@gmail.com" className="underline text-blue-400">ecelldtu@gmail.com</a>.
                            </li>
                        </ol>
                    </div>

                    <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
                </div>
            </>
            );

        </>
    );
};

export default BookingForm;
