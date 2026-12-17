'use client';
import { useState } from "react";
import axios from "axios";
import Script from "next/script";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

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
      await axios.post("https://ecell-orcin.vercel.app/startup/", formData);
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
        color: "#0B1D35",
      },
    };

    const rzp1 = new window.Razorpay(options);
    rzp1.open();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-32 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto summit-glass-deep p-6 sm:p-10 text-[#F4F8FB] font-inter rounded-3xl">
          <div className="text-center mb-10 leading-snug">
            <h1 className="text-2xl md:text-4xl font-bold font-space">Registration form for</h1>
            <h2 className="text-2xl md:text-4xl font-bold font-space text-gradient-summit mt-2">
              Techstars - Startup Weekend
            </h2>
            <h3 className="text-base md:text-lg font-medium text-[#F4BD43] mt-1 font-space">
              by E-Cell DTU
            </h3>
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
                  <label className="block text-sm font-medium text-[#BFE8F2] mb-1.5 capitalize">
                    {name.replace(/([A-Z])/g, " $1")}
                  </label>
                  <input
                    type={type}
                    name={name}
                    value={formData[name]}
                    onChange={handleChange}
                    className="summit-input text-sm md:text-base"
                    required
                  />
                </div>
              ))}
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-[#BFE8F2] mb-1.5">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="summit-input text-sm md:text-base"
                required
              >
                <option value="" className="bg-[#071426]">Select Gender</option>
                <option value="male" className="bg-[#071426]">Male</option>
                <option value="female" className="bg-[#071426]">Female</option>
                <option value="other" className="bg-[#071426]">Other</option>
              </select>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-[#BFE8F2] mb-1.5">Coupon Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="summit-input text-sm md:text-base"
                  placeholder="Enter coupon code"
                />
                <button
                  type="button"
                  onClick={handleCouponApply}
                  className="summit-btn-secondary px-5 py-2.5 text-sm shrink-0"
                >
                  Apply
                </button>
              </div>
            </div>

            <div className="mt-6 text-lg font-bold font-space text-[#F4BD43]">
              Total Amount: ₹{amount}
            </div>
            <button type="submit" className="summit-btn-primary w-full py-3.5 mt-5 text-base md:text-lg">
              Submit
            </button>
          </form>

          {/* Terms & Conditions Section */}
          <div className="mt-10 bg-[#071426]/65 border border-[#BFE8F2]/12 p-6 rounded-2xl text-sm md:text-base leading-relaxed text-[#DCE5EC]/85">
            <h2 className="text-xl font-bold font-space text-[#F4F8FB] mb-4 text-center">
              Terms &amp; Conditions
            </h2>
            <p className="mb-4">
              Welcome to the Startup Weekend by E-Cell DTU 2025 accommodation services. By proceeding with the booking, you agree to the following terms and conditions:
            </p>

            <ol className="list-decimal pl-6 space-y-2.5">
              <li>
                <strong className="text-[#F4F8FB]">Payment Policy:</strong> All payments made for accommodation during Startup Weekend 2025 are strictly non-refundable.
              </li>
              <li>
                <strong className="text-[#F4F8FB]">Booking Confirmation:</strong> Your booking will only be confirmed upon full payment. Retain the payment receipt for verification.
              </li>
              <li>
                <strong className="text-[#F4F8FB]">Code of Conduct:</strong> Attendees must maintain decorum. Misconduct may result in removal without refund.
              </li>
              <li>
                <strong className="text-[#F4F8FB]">Liability:</strong> Organizers are not liable for any lost, stolen, or damaged belongings.
              </li>
              <li>
                <strong className="text-[#F4F8FB]">Amendments to Terms:</strong> Organizers may amend terms at any time. Stay updated with changes.
              </li>
              <li>
                <strong className="text-[#F4F8FB]">Health and Safety:</strong> Attendees must comply with all venue protocols. Non-compliance may lead to penalties.
              </li>
              <li>
                <strong className="text-[#F4F8FB]">Contact Information:</strong> For queries, email us at{" "}
                <a href="mailto:ecelldtu@gmail.com" className="underline text-[#6DD6E8] hover:text-[#F4BD43]">
                  ecelldtu@gmail.com
                </a>.
              </li>
            </ol>
          </div>

          <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookingForm;
