"use client";

import React, { useState } from 'react';

type FormDataState = {
  name: string;
  companyName: string;
  emailAddress: string;
  companyWebsite: string;
  mobileNumber: string;
  location: string;
  description: string;
  stayUpdated: boolean;
  acceptPrivacy: boolean;
};

// The main App component for the contact form
const App = () => {
  // State for form data
  const [formData, setFormData] = useState<FormDataState>({
    name: '',
    companyName: '',
    emailAddress: '',
    companyWebsite: '',
    mobileNumber: '',
    location: '',
    description: '',
    stayUpdated: false,
    acceptPrivacy: false,
  });

  // State for form submission status
  const [submissionStatus, setSubmissionStatus] = useState<string>('');

  // Handle input changes for text fields
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle checkbox changes
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: checked,
    }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmissionStatus('Submitting...');
    // In a real application, you would send the data to an API here.
    // For this example, we'll just simulate a successful submission.
    console.log('Form Data Submitted:', formData);
    setTimeout(() => {
      setSubmissionStatus('Thank you for your submission!');
      // You could reset the form here if needed.
      setFormData({
        name: '',
        companyName: '',
        emailAddress: '',
        companyWebsite: '',
        mobileNumber: '',
        location: '',
        description: '',
        stayUpdated: false,
        acceptPrivacy: false,
      });
    }, 2000);
  };

  return (
    <div className="bg-white min-h-screen py-16 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
      <div className="max-w-4xl w-full bg-white p-8 rounded-lg shadow-lg border-2 border-gray-200">
        <h1 className="text-gray-900 text-3xl font-bold mb-2">GET IN TOUCH WITH US</h1>
        <p className="text-gray-600 mb-8">
          Stay up to date with <span className="text-orange-500 font-bold">Aerosys</span>. Be the first to hear about Aerosys exclusive events and new products releases.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Input fields */}
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="w-full bg-gray-50 border border-gray-300 rounded-md p-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="companyName"
              placeholder="Company Name*"
              className="w-full bg-gray-50 border border-gray-300 rounded-md p-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              value={formData.companyName}
              onChange={handleInputChange}
              required
            />
            <input
              type="email"
              name="emailAddress"
              placeholder="Email Address*"
              className="w-full bg-gray-50 border border-gray-300 rounded-md p-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              value={formData.emailAddress}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="companyWebsite"
              placeholder="Company Website"
              className="w-full bg-gray-50 border border-gray-300 rounded-md p-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              value={formData.companyWebsite}
              onChange={handleInputChange}
            />
            <input
              type="tel"
              name="mobileNumber"
              placeholder="Mobile Number*"
              className="w-full bg-gray-50 border border-gray-300 rounded-md p-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              value={formData.mobileNumber}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="location"
              placeholder="Location*"
              className="w-full bg-gray-50 border border-gray-300 rounded-md p-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              value={formData.location}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="w-full">
            <textarea
              name="description"
              placeholder="Please briefly describe the Requirement:"
              className="w-full bg-gray-50 border border-gray-300 rounded-md p-3 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-orange-500 h-32"
              value={formData.description}
              onChange={handleInputChange}
            />
          </div>

          {/* Checkboxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                name="stayUpdated"
                className="form-checkbox text-orange-500 h-4 w-4 rounded-md focus:ring-transparent border-gray-500 bg-transparent"
                checked={formData.stayUpdated}
                onChange={handleCheckboxChange}
              />
              <span className="ml-2">I want to stay updated and agree to receive a newsletter</span>
            </label>
            <label className="flex items-center text-gray-400 cursor-pointer">
              <input
                type="checkbox"
                name="acceptPrivacy"
                className="form-checkbox text-orange-500 h-4 w-4 rounded-md focus:ring-transparent border-gray-500 bg-transparent"
                checked={formData.acceptPrivacy}
                onChange={handleCheckboxChange}
                required
              />
              <span className="ml-2">I have read and accept the privacy policy</span>
            </label>
          </div>

          <p className="text-gray-500 text-sm mt-4">
            Never share sensitive information (credit card numbers, social security numbers, passwords) through this form. This site is protected by reCAPTCHA and the Google{' '}
            <a href="#" className="text-orange-400 hover:underline">
              Privacy Policy
            </a>{' '}
            and{' '}
            <a href="#" className="text-orange-400 hover:underline">
              Terms of Service
            </a>{' '}
            apply.
          </p>

          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition-colors duration-200"
          >
            SUBMIT NOW
          </button>
        </form>

        {submissionStatus && (
          <p className="mt-4 text-center text-green-500">{submissionStatus}</p>
        )}
      </div>
    </div>
  );
};

export default App;
