import React, { useState } from 'react';
import { ViewProps } from '../types';
import { Header, ListItem, RadioIcon } from './Shared';
import { UploadCloud, CheckCircle } from 'lucide-react';

export const InquiryView: React.FC<ViewProps> = ({ onNavigate }) => {
  const [selectedType, setSelectedType] = useState<number | null>(null);
  // Pre-fill email with mock account email
  const [email, setEmail] = useState('john.doe@lalamove.com');
  const [verificationCode, setVerificationCode] = useState('');
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'sent' | 'verified'>('idle');
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Mock username for display
  const username = "John";

  const inquiryOptions = [
    {
      id: 1,
      label: "Export personal information",
      desc: "Download a copy of your personal information Lalamove holds"
    },
    {
      id: 2,
      label: "Correct personal information",
      desc: "Fix any personal information that is inaccurate, or complete any information that is missing"
    },
    {
      id: 3,
      label: "Erase personal information",
      desc: "Request the permanent deletion of your personal information. Please note this action is irreversible"
    },
    {
      id: 4,
      label: "Appeal a decision",
      desc: "Request a review if your previous privacy request was denied"
    },
    {
      id: 5,
      label: "Other privacy requests or questions",
      desc: "Submit any other requests or questions related to personal information or privacy rights that are not listed above."
    },
    {
      id: 6,
      label: "Contact the Data Protection Officer (DPO)",
      desc: ""
    }
  ];

  const getPlaceholder = () => {
    switch (selectedType) {
      case 1:
        return "Tell us which personal information you would like to access or download.";
      case 2:
        return "Tell us which personal information is inaccurate or incomplete.";
      case 3:
        return "Tell us which personal information you want us to delete.";
      case 4:
        return "Tell us which decision you want us to review and why.";
      case 5:
        return "Tell us the privacy request or question you need help with.";
      case 6:
        return "Tell us the privacy question or concern you would like to raise with the Data Protection Officer.";
      default:
        return "Please describe your request...";
    }
  };

  const handleSendCode = () => {
    if (email) {
      setVerificationStatus('sent');
    }
  };

  const handleVerify = () => {
    if (verificationCode) {
      setVerificationStatus('verified');
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="flex flex-col h-full bg-white animate-fadeIn">
         {/* Success View */}
         <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Your request has been submitted</h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
                We will contact you at <span className="font-semibold text-gray-900">{email}</span> as soon as possible regarding this request.
            </p>
         </div>
         {/* Footer Action */}
         <div className="p-4 border-t border-gray-100 bg-white">
            <button 
              onClick={() => onNavigate('privacy')}
              className="w-full bg-[#ff6600] text-white font-bold py-3.5 rounded-lg shadow-sm text-base active:bg-orange-600 transition-colors"
            >
                Done
            </button>
         </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <Header title="Submit a privacy inquiry" onBack={() => onNavigate('privacy')} showBack={true} />

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {/* Greeting and Header Section */}
        <div className="px-4 py-4 bg-gray-50 border-b border-gray-100">
          <h1 className="text-gray-900 font-bold text-xl mb-2">Hi, {username}</h1>
          <h2 className="text-gray-900 font-semibold text-lg mb-1">Submit a privacy inquiry</h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            This page is intended for submitting request for your personal information and for contacting the Data Protection Officer (DPO).
          </p>
        </div>

        {/* Options List */}
        <div className="border-b border-gray-200">
            {inquiryOptions.map((option) => (
                <ListItem
                    key={option.id}
                    label={option.label}
                    subLabel={option.desc || undefined}
                    rightElement={<RadioIcon selected={selectedType === option.id} />}
                    onClick={() => setSelectedType(option.id)}
                    className={selectedType === option.id ? "bg-orange-50/30" : ""}
                />
            ))}
        </div>

        {/* Form Section */}
        <div className="p-4 space-y-6 pb-8">
            {/* Text Area */}
            <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                    <span className="text-[#ff6600] mr-1">*</span>
                    (Required) Provide more details about why you are contacting Lalamove
                </label>
                <textarea 
                    className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ff6600] focus:border-[#ff6600] text-sm resize-none appearance-none"
                    placeholder={getPlaceholder()}
                ></textarea>
            </div>

            {/* File Upload */}
            <div>
                 <label className="block text-sm font-semibold text-gray-900 mb-2">
                    (Optional) Provide any documents that may help us verify your identity or process your request.
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer group">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center mb-2 group-hover:bg-gray-200 transition-colors">
                        <UploadCloud className="w-6 h-6 text-gray-400" />
                    </div>
                    <span className="text-sm text-[#ff6600] font-medium">Click to upload</span>
                    <span className="text-xs text-gray-400 mt-1">SVG, PNG, JPG or PDF (max. 10MB)</span>
                </div>
            </div>

            {/* State Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Your State
              </label>
              <div className="relative">
                <select className="w-full p-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ff6600] focus:border-[#ff6600] text-sm appearance-none text-gray-900">
                  <option value="" disabled selected>Select a state</option>
                  <option value="CA">California</option>
                  <option value="NY">New York</option>
                  <option value="TX">Texas</option>
                  <option value="IL">Illinois</option>
                  <option value="FL">Florida</option>
                  <option value="other">Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Please select the state where you currently reside.
              </p>
            </div>

            {/* Email Verification Section */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Email address (required)
              </label>
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={verificationStatus !== 'idle'}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ff6600] focus:border-[#ff6600] text-sm disabled:bg-gray-100 disabled:text-gray-500"
                placeholder="name@example.com"
              />
              <p className="text-xs text-gray-500 mt-1 mb-3">
                We will only use this email to contact you about the request.
              </p>

              {verificationStatus === 'idle' && (
                <button 
                  onClick={handleSendCode}
                  className="px-4 py-2 border border-[#ff6600] text-[#ff6600] rounded-lg text-sm font-medium hover:bg-orange-50 transition-colors"
                >
                  Send verification code
                </button>
              )}

              {/* Verification Code Input */}
              {verificationStatus === 'sent' && (
                <div className="mt-4 animate-fadeIn">
                   <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Verification code
                  </label>
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#ff6600] focus:border-[#ff6600] text-sm"
                      placeholder="Enter code"
                    />
                    <button 
                      onClick={handleVerify}
                      className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium whitespace-nowrap"
                    >
                      Verify
                    </button>
                  </div>
                </div>
              )}

              {/* Verified Success State */}
              {verificationStatus === 'verified' && (
                <div className="mt-2 flex items-center text-green-600 bg-green-50 p-2 rounded-lg border border-green-100">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium">Email verified.</span>
                </div>
              )}
            </div>

        </div>
      </div>

       {/* Submit Button Footer */}
       <div className="p-4 border-t border-gray-100 bg-white z-10">
            <button 
              onClick={handleSubmit}
              className={`w-full font-bold py-3.5 rounded-lg shadow-sm text-base transition-colors ${
                verificationStatus === 'verified' 
                  ? 'bg-[#ff6600] text-white active:bg-orange-600' 
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              disabled={verificationStatus !== 'verified'}
            >
                Submit
            </button>
        </div>
    </div>
  );
};
