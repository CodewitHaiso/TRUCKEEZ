import { useState } from "react";
import emailjs from "@emailjs/browser";
import { MdOutlineCall, MdOutlineEmail } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { CgFacebook } from "react-icons/cg";
import { BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    mcDot: "",
    email: "",
    truck: "",
    message: "",
    mcFile: null,
    w9File: null,
    coiFile: null,
    noaFile: null,
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Convert file to Base64 for EmailJS
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      if (!file) return resolve("");
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const fullName = `${formData.firstName} ${formData.lastName}`;

    // Convert all files to Base64
    const mcFileBase64 = await toBase64(formData.mcFile);
    const w9FileBase64 = await toBase64(formData.w9File);
    const coiFileBase64 = await toBase64(formData.coiFile);
    const noaFileBase64 = await toBase64(formData.noaFile);

    emailjs
      .send(
        "service_l78es2q", // ✅ your service ID
        "template_6b6dt65", // ✅ your template ID
        {
          name: fullName,
          phone: formData.phone,
          mcDot: formData.mcDot,
          email: formData.email,
          truck: formData.truck,
          message: formData.message,
          mcFile: mcFileBase64,
          w9File: w9FileBase64,
          coiFile: coiFileBase64,
          noaFile: noaFileBase64,
        },
        "_w9xX8Fq4Rw9EKB5e" // ✅ your public key
      )
      .then(() => {
        setStatus("✅ Message sent successfully!");
        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          mcDot: "",
          email: "",
          truck: "",
          message: "",
          mcFile: null,
          w9File: null,
          coiFile: null,
          noaFile: null,
        });
      })
      .catch(() => setStatus("❌ Failed to send. Try again."));
  };

  return (
    <section className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 p-6 md:p-12 bg-[#fffffe] rounded-xl">
      {/* Sidebar */}
      <aside className="w-full bg-[#171717] flex flex-col justify-between p-8 rounded-xl text-white">
        <div className="w-full h-32 bg-[#171717] rounded-lg mb-6 flex items-center justify-center">
          <img src="./Images/contact.png" alt="Contact" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Contact Information</h1>
        <p className="text-sm opacity-80 mb-8">
          Have a question about our transport services? Get in touch with our team.
        </p>
        <div className="flex flex-col gap-4 text-gray-200">
          <p className="flex items-center gap-3"><MdOutlineCall /> (302) 468-6787</p>
          <p className="flex items-center gap-3"><MdOutlineEmail /> sales@truckeez.co</p>
          <p className="flex items-center gap-3"><IoLocationOutline /> 6 City, State, ZIP Richmond, KY</p>
        </div>
        <div className="flex gap-3 mt-8">
          {[CgFacebook, BsTwitter, BsInstagram, BsLinkedin].map((Icon, idx) => (
            <a key={idx} className="p-2 cursor-pointer rounded-full bg-orange-500 hover:bg-white hover:text-orange-500 transition">
              <Icon />
            </a>
          ))}
        </div>
      </aside>

      {/* Form */}
      <form onSubmit={sendEmail} className="pt-4">
        <h2 className="text-3xl font-bold text-[orange] mb-3">Get in Touch</h2>
        <p className="text-gray-600 mb-8">Fill out the form below and we will get back to you.</p>

        {/* Name Fields */}
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex flex-col w-full">
            <label className="text-sm text-[#171717]">First Name</label>
            <input
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="border-b-2 border-gray-300 focus:border-orange-500 outline-none py-1 bg-transparent"
            />
          </div>
          <div className="flex flex-col w-full">
            <label className="text-sm text-[#171717]">Last Name</label>
            <input
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="border-b-2 border-gray-300 focus:border-orange-500 outline-none py-1 bg-transparent"
            />
          </div>
        </div>

        {/* Phone + MC/DOT */}
        <div className="flex flex-col sm:flex-row gap-6 mt-6">
          <div className="flex flex-col w-full">
            <label className="text-sm text-[#171717]">Phone</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="border-b-2 border-gray-300 focus:border-orange-500 outline-none py-1 bg-transparent"
            />
          </div>
          <div className="flex flex-col w-full">
            <label className="text-sm text-[#171717]">MC or DOT</label>
            <input
              name="mcDot"
              value={formData.mcDot}
              onChange={handleChange}
              className="border-b-2 border-gray-300 focus:border-orange-500 outline-none py-1 bg-transparent"
            />
          </div>
        </div>

        {/* Email + Truck */}
        <div className="flex flex-col sm:flex-row gap-6 mt-6">
          <div className="flex flex-col w-full">
            <label className="text-sm text-[#171717]">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="border-b-2 border-gray-300 focus:border-orange-500 outline-none py-1 bg-transparent"
            />
          </div>
          <div className="flex flex-col w-full">
            <label className="text-sm text-[#171717]">Select Truck</label>
            <select
              name="truck"
              value={formData.truck}
              onChange={handleChange}
              className="border-b-2 border-gray-300 focus:border-orange-500 outline-none py-1 bg-transparent"
            >
              <option value="">Select Truck</option>
              <option>Flatbed</option>
              <option>Reefer</option>
              <option>Dry Van</option>
              <option>Power Only</option>
            </select>
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col mt-6">
          <label className="text-sm text-[#171717]">Message</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="border-b-2 border-gray-300 focus:border-orange-500 outline-none py-1 bg-transparent min-h-[80px]"
          />
        </div>

        {/* File Uploads */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
          {["mcFile", "w9File", "coiFile", "noaFile"].map((field, idx) => {
            const labels = ["MC Authority", "W9 Form", "COI", "NOA"];
            return (
              <div key={field} className="flex flex-col">
                <label className="text-sm text-[#171717]">{labels[idx]}</label>
                <input
                  type="file"
                  name={field}
                  onChange={handleChange}
                  className="mt-2 text-sm border border-gray-200 rounded-md p-1 bg-white"
                />
              </div>
            );
          })}
        </div>

        {/* Submit */}
        <div className="w-full flex justify-end mt-8">
          <button
            type="submit"
            className="py-3 px-8 bg-orange-500 hover:bg-orange-600 text-white rounded-md text-lg transition"
          >
            Send Message
          </button>
        </div>

        {status && <p className="mt-4 text-sm text-gray-700">{status}</p>}
      </form>
    </section>
  );
};

export default ContactForm;
