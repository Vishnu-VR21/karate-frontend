import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import axios from "axios";
import { toast } from "sonner";
import config from "../../../utlis/config";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedValue = value;

    if (name === "mobile") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    const mobilePattern = /^[0-9]{10}$/;

    setErrors((prev) => {
      const newErrors = { ...prev };

      if (name === "name") {
        newErrors.name = updatedValue.trim() ? "" : "Name is required";
      }

      if (name === "email") {
        if (!updatedValue.trim()) {
          newErrors.email = "Email is required";
        } else if (!emailPattern.test(updatedValue.trim())) {
          newErrors.email = "Enter a valid Gmail address";
        } else {
          newErrors.email = "";
        }
      }

      if (name === "mobile") {
        if (!updatedValue.trim()) {
          newErrors.mobile = "Mobile number is required";
        } else if (!mobilePattern.test(updatedValue)) {
          newErrors.mobile = "Mobile number must be exactly 10 digits";
        } else {
          newErrors.mobile = "";
        }
      }

      if (name === "message") {
        newErrors.message = updatedValue.trim() ? "" : "Message is required";
      }

      newErrors.submit = "";

      return newErrors;
    });
  };

  const validateForm = () => {
    const newErrors = {};
    const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    const mobilePattern = /^[0-9]{10}$/;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Enter a valid Gmail address";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!mobilePattern.test(formData.mobile.trim())) {
      newErrors.mobile = "Mobile number must be exactly 10 digits";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || !validateForm()) {
      return;
    }

    setLoading(true);

    try {
      await axios.post(`${config.baseurl}submit_enquiry/`, formData);

      toast.success("Enquiry submitted successfully!", {
        style: {
          background: "#a92129",
          color: "#f4f0e7",
          border: "none",
        },
      });

      setFormData({
        name: "",
        email: "",
        mobile: "",
        message: "",
      });

      setErrors({});
    } catch (error) {
      console.error("Enquiry submission error:", error);

      const backendMessage =
        error.response?.data?.message ||
        error.response?.data?.detail ||
        "Something went wrong. Please try again.";

      toast.error(backendMessage, {
        style: {
          background: "#f4f0e7",
          color: "#181715",
          border: "none",
        },
      });

      setErrors((prev) => ({
        ...prev,
        submit: backendMessage,
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#f4f0e7] text-[#181715]">
      <section className="relative px-6 sm:px-10 lg:px-16 pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="relative max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-4 mb-7">
              <span className="w-12 h-px bg-[#a92129]" />
              <span className="text-xs tracking-[0.35em] uppercase text-[#a92129] font-semibold">
                Get In Touch
              </span>
            </div>
            <h1 className="font-serif text-6xl sm:text-7xl lg:text-9xl leading-[0.82] tracking-[-0.04em]">
              Start your
              <br />
              <span className="text-[#a92129] italic">journey.</span>
            </h1>
            <p className="mt-10 max-w-2xl text-lg sm:text-xl leading-8 text-[#181715]/65">
              Interested in training with us? Tell us a little about yourself
              and how we can help you take your first step into martial arts.
            </p>
          </motion.div>
        </div>
      </section>
      <section className="px-6 sm:px-10 lg:px-16 pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.75fr_1.25fr] gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="lg:pt-8"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-[#a92129] font-semibold">
              Enquiry
            </span>
            <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.9] mt-5">
              Tell us
              <br />
              <span className="italic">about you.</span>
            </h2>
            <p className="mt-8 max-w-md text-[#181715]/60 leading-7">
              Whether you are completely new to karate or already have
              experience, reach out to us. Our team will get in touch with you
              and help you understand the next step.
            </p>
            <div className="mt-12 flex items-center gap-4">
              <div className="w-10 h-px bg-[#b08a52]" />
              <span className="font-serif italic text-lg text-[#181715]/70">
                Every journey begins somewhere.
              </span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#e9e2d5] p-6 sm:p-10 lg:p-12"
            >
              <div className="grid sm:grid-cols-2 gap-7">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs tracking-[0.2em] uppercase font-semibold mb-3"
                  >
                    Name <span className="text-[#a92129]">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="Your name"
                    className={`w-full bg-transparent border-b ${errors.name ? "border-[#a92129]" : "border-[#181715]/25"} px-0 py-4 outline-none placeholder:text-[#181715]/35 focus:border-[#a92129] transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
                  />
                  {errors.name && (
                    <p className="mt-2 text-sm text-[#a92129]">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="mobile"
                    className="block text-xs tracking-[0.2em] uppercase font-semibold mb-3"
                  >
                    Mobile Number <span className="text-[#a92129]">*</span>
                  </label>
                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={formData.mobile}
                    onChange={handleChange}
                    disabled={loading}
                    placeholder="10 digit mobile number"
                    className={`w-full bg-transparent border-b ${errors.mobile ? "border-[#a92129]" : "border-[#181715]/25"} px-0 py-4 outline-none placeholder:text-[#181715]/35 focus:border-[#a92129] transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
                  />
                  {errors.mobile && (
                    <p className="mt-2 text-sm text-[#a92129]">
                      {errors.mobile}
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-8">
                <label
                  htmlFor="email"
                  className="block text-xs tracking-[0.2em] uppercase font-semibold mb-3"
                >
                  Email Address <span className="text-[#a92129]">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="user@gmail.com"
                  className={`w-full bg-transparent border-b ${errors.email ? "border-[#a92129]" : "border-[#181715]/25"} px-0 py-4 outline-none placeholder:text-[#181715]/35 focus:border-[#a92129] transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-[#a92129]">{errors.email}</p>
                )}
              </div>
              <div className="mt-8">
                <label
                  htmlFor="message"
                  className="block text-xs tracking-[0.2em] uppercase font-semibold mb-3"
                >
                  Message <span className="text-[#a92129]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  disabled={loading}
                  placeholder="Tell us what you would like to know..."
                  className={`w-full resize-none bg-transparent border-b ${errors.message ? "border-[#a92129]" : "border-[#181715]/25"} px-0 py-4 outline-none placeholder:text-[#181715]/35 focus:border-[#a92129] transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
                />
                {errors.message && (
                  <p className="mt-2 text-sm text-[#a92129]">
                    {errors.message}
                  </p>
                )}
              </div>
              {errors.submit && (
                <p className="mt-5 text-sm text-[#a92129]">{errors.submit}</p>
              )}
              <div className="mt-10">
                <button
                  type="submit"
                  disabled={loading}
                  className="group inline-flex items-center justify-center gap-4 bg-[#a92129] text-[#f4f0e7] px-7 sm:px-9 py-4 text-sm tracking-[0.15em] uppercase font-semibold hover:bg-[#181715] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-[#a92129]"
                >
                  {loading ? "Sending..." : "Send Enquiry"}
                  {!loading && (
                    <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
      <section className="relative bg-[#181715] text-[#f4f0e7] px-6 sm:px-10 lg:px-16 py-24 lg:py-32 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto text-center"
        >
          <span className="text-xs tracking-[0.35em] uppercase text-[#b08a52]">
            Begin
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-8xl leading-[0.88] mt-6">
            One message.
            <br />
            <span className="italic text-[#b08a52]">One first step.</span>
          </h2>
        </motion.div>
      </section>
    </div>
  );
}
