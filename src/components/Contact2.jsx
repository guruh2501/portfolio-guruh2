import { Send } from "lucide-react";
import contactImg from "../assets/contactImg.png";
import { useState } from "react";
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaTelegram,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";

const Contact2 = () => {
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const sosialLinks = [
    {
      Icon: FaLinkedinIn,
      label: "Instagram",
      url: "https://www.instagram.com/ggruuh_/",
      color: "hover:text-pink-500 hover:border-pink-500/40",
    },
    {
      Icon: FaGithub,
      label: "Facebook",
      url: "https://facebook.com/guruh.guniawan.25/",
      color: "hover:text-blue-500 hover:border-blue-500/40",
    },
    {
      Icon: FaTiktok,
      label: "TikTok",
      url: "https://www.tiktok.com/@guruh_guniawan",
      color: "hover:text-purple-500 hover:border-purple-500/40",
    },
    {
      Icon: FaTelegram,
      label: "Telegram",
      url: "https://t.me/guruhguniawan",
      color: "hover:text-sky-500 hover:border-sky-500/40",
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");
    setStatusType("");

    try {
      const response = await fetch(
        "https://portfolio-guruh2.ethiodeploy.app/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        },
      );

      const result = await response.json();

      if (response.ok) {
        setStatus(result.message);
        setStatusType("success");

        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("Failed to send message!");
        setStatusType("error");
      }
    } catch (error) {
      setStatus("An error occurred while sending your message!");
      setStatusType("error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "peer w-full px-5 pt-6 pb-3 rounded-xl border outline-none text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-red-500 dark:focus:border-red-400";

  const labelClass =
    "absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 pointer-events-none transition-all duration-300 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-red-500 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-xs";

  return (
    <section
      id="contact"
      className="py-20 relative overflow-hidden -scroll-mt-16"
    >
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Heading */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 dark:text-white text-gray-900">
            Get In <span className="text-red-500 dark:text-red-400">Touch</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Feel free to reach out. I'm always open to discussing new projects.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Form - Left */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 dark:bg-zinc-900/30 bg-white/50 p-8 sm:p-10 rounded-3xl border dark:border-zinc-800 border-gray-200 backdrop-blur-sm w-full max-w-xl mx-auto lg:mx-0 order-2 lg:order-1"
            data-aos="fade-right"
          >
            {/* Name */}
            <div className="relative">
              <input
                type="text"
                id="name"
                placeholder=" "
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
                required
              />
              <label htmlFor="name" className={labelClass}>
                Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                id="email"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                required
              />
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                rows="5"
                id="message"
                placeholder=" "
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={`${inputClass} resize-none peer`}
                required
              />
              <label
                htmlFor="message"
                className="absolute left-5 top-6 text-gray-500 dark:text-gray-400
                pointer-events-none transition-all duration-300
                peer-focus:top-2 peer-focus:text-xs peer-focus:text-red-500
                peer-[:not(:placeholder-shown)]:top-2
                peer-[:not(:placeholder-shown)]:text-xs"
              >
                Message
              </label>
            </div>

            {/* Status */}
            {status && (
              <p
                className={`text-sm font-medium ${
                  statusType === "success" ? "text-green-500" : "text-red-500"
                }`}
              >
                {status}
              </p>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-medium text-base bg-red-600 hover:bg-red-700 active:scale-98 transition-all cursor-pointer w-full sm:w-fit disabled:opacity-60"
            >
              <Send size={18} />
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {/* Right Side - Image & Social Media */}
          <div
            className="flex flex-col items-center gap-8 order-1 lg:order-2"
            data-aos="fade-left"
          >
            {/* Image */}

            <div className="relative flex justify-center w-full group">
              {/* Background Glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-75 h-90 rounded-3xl bg-red-400/40 dark:bg-red-500/30 blur-3xl scale-110"></div>
              </div>

              {/* React Orbit - Behind Image */}
              <div className="absolute inset-[-12%] z-0 pointer-events-none flex items-center justify-center">
                <svg
                  viewBox="0 0 400 400"
                  className="w-full h-full overflow-visible opacity-70 transition-transform duration-1000 ease-in-out group-hover:rotate-180"
                  fill="none"
                >
                  <ellipse
                    cx="200"
                    cy="200"
                    rx="180"
                    ry="65"
                    stroke="#EF4444"
                    strokeWidth="1.5"
                  />
                  <ellipse
                    cx="200"
                    cy="200"
                    rx="180"
                    ry="65"
                    transform="rotate(60 200 200)"
                    stroke="#F87171"
                    strokeWidth="1.5"
                  />
                  <ellipse
                    cx="200"
                    cy="200"
                    rx="180"
                    ry="65"
                    transform="rotate(120 200 200)"
                    stroke="#DC2626"
                    strokeWidth="1.5"
                  />

                  {/* Orbit Points */}
                  <circle cx="20" cy="200" r="4" fill="#F87171" />
                  <circle cx="380" cy="200" r="4" fill="#EF4444" />
                  <circle cx="200" cy="20" r="4" fill="#FCA5A5" />
                  <circle cx="200" cy="380" r="4" fill="#FCA5A5" />

                  {/* Sparkles */}
                  <path
                    d="M35 55 V65 M30 60 H40"
                    stroke="#FCA5A5"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M365 335 V345 M360 340 H370"
                    stroke="#FCA5A5"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Profile Card - In Front */}
              <div className="relative p-3 rounded-full border border-red-500/30 bg-white/10 dark:bg-white/5 transition-all duration-500 group-hover:-translate-y-2 group-hover:border-red-500/60">
                <div className="w-72 h-80 sm:w-80 sm:h-96 lg:w-94 lg:h-94 overflow-hidden rounded-full">
                  <img
                    src={contactImg}
                    alt="Contact"
                    className="w-full h-full object-cover rounded-full scale-90"
                  />
                </div>
              </div>
            </div>

            {/* Social Media */}
            {/* <div className="flex justify-center gap-4">
              {sosialLinks.map((social, index) => {
                const IconComponent = social.Icon;

                return (
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={social.label}
                    aria-label={social.label}
                    data-aos="zoom-in"
                    data-aos-delay={index * 100}
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-xl border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm dark:text-gray-300 text-gray-700 transition-all duration-300 shadow-sm hover:scale-110 hover:shadow-lg ${social.color}`}
                  >
                    <IconComponent />
                  </a>
                );
              })}
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact2;
