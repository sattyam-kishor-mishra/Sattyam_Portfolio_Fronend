import React from 'react';
import { IconType } from 'react-icons';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiCalendar } from 'react-icons/fi';

interface ContactInfo {
  icon: IconType;
  label: string;
  value: string;
  link: string | null;
}

const contactInfo: ContactInfo[] = [
  { icon: FiMail, label: "Email", value: "mishra.sattyamkishor@gmail.com", link: "mailto:mishra.sattyamkishor@gmail.com" },
  { icon: FiPhone, label: "Phone", value: "+91 8299818366", link: "tel:+918299818366" },
  { icon: FiMapPin, label: "Location", value: "Ghaziabad, Uttar Pradesh, India", link: null },
  { icon: FiCalendar, label: "DOB", value: "31 December 1984", link: null },
  { icon: FiLinkedin, label: "LinkedIn", value: "sattyam-kishor-mishra", link: "https://www.linkedin.com/in/sattyam-kishor-mishra-a36b80161/" }
];

const Contact: React.FC = () => {
  return (
    <section id="contact" className="bg-gray-50 dark:bg-gray-900">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">Get In Touch</h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto rounded-full"></div>
          <p className="section-subtitle">Let's connect and discuss how I can contribute to your team</p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="bg-teal-600 p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
                <p className="text-teal-100 mb-8">Available for opportunities and collaborations.</p>
                <div className="space-y-4">
                  {contactInfo.map((info, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      {React.createElement(info.icon as any, { className: "text-teal-200 text-xl" })}
                      {info.link ? (
                        <a href={info.link} target="_blank" rel="noopener noreferrer" className="hover:underline text-teal-50">
                          {info.value}
                        </a>
                      ) : (
                        <span className="text-teal-50">{info.value}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-8">
                <form action="https://formspree.io/f/xkgnngkp" method="POST" className="space-y-4">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 mb-2">Name</label>
                    <input type="text" name="name" required className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 mb-2">Email</label>
                    <input type="email" name="email" required className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white" />
                  </div>
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 mb-2">Message</label>
                    <textarea name="message" rows={4} required className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-gray-700 dark:text-white"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-teal-600 text-white py-2 rounded-lg font-semibold hover:bg-teal-700 transition-colors">
                    Send Message
                  </button>
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
                    *This form uses Formspree for handling submissions
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;