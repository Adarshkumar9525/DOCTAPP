


import React from 'react'
import { assets } from '../assets/assets'

export const About = () => {
  return (
    <div className="px-4 md:px-10">

      {/* Heading */}
      <div className="text-center text-2xl pt-20 text-gray-500">
        <p>
          About <span className="text-gray-700 font-medium">Us</span>
        </p>
      </div>

      {/* About Section */}
      <div className="my-10 flex flex-col md:flex-row gap-12">
        <img
          className="w-full md:max-w-[360px] rounded-lg"
          src={assets.about_image}
          alt="About Prescripto"
        />

        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600">
          <p>
            Welcome to Prescripto, your trusted partner in managing your healthcare
            needs conveniently and efficiently. At Prescripto, we understand the challenges
            individuals face when it comes to scheduling doctor appointments and managing
            their health records.
          </p>

          <p>
            Prescripto is committed to excellence in healthcare technology. We continuously
            strive to enhance our platform by integrating the latest advancements to
            improve user experience and deliver superior service. Whether you're booking
            your first appointment or managing ongoing care, Prescripto is here to support
            you every step of the way.
          </p>

          <b className="text-gray-800 text-base">Our Vision</b>

          <p>
            Our vision at Prescripto is to create a seamless healthcare experience for every
            user. We aim to bridge the gap between patients and healthcare providers,
            making it easier for you to access the care you need, when you need it.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="text-xl my-6">
        <p className="text-gray-700 font-semibold">WHY CHOOSE US</p>
      </div>

      <div className="flex flex-col md:flex-row mb-20">

        {/* Efficiency */}
        <div className="border px-10 md:px-16 py-8 flex flex-col gap-5 text-[15px] hover:bg-blue-600 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer w-full md:w-1/3">
          <b>EFFICIENCY</b>
          <p>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
        </div>

        {/* Convenience */}
        <div className="border px-10 md:px-16 py-8 flex flex-col gap-5 text-[15px] hover:bg-blue-600 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer w-full md:w-1/3">
          <b>CONVENIENCE</b>
          <p>Access to a network of trusted healthcare professionals in your area.</p>
        </div>

        {/* Personalization */}
        <div className="border px-10 md:px-16 py-8 flex flex-col gap-5 text-[15px] hover:bg-blue-600 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer w-full md:w-1/3">
          <b>PERSONALIZATION</b>
          <p>Tailored recommendations and reminders to help you stay on top of your health.</p>
        </div>

      </div>
    </div>
  );
};
