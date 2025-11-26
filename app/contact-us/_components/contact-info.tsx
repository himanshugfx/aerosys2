import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { FaFacebookF, FaInstagram, FaPinterestP, FaXTwitter } from 'react-icons/fa6'

export default function ContactInfo() {
  return (
    <div className="w-full md:w-1/2 p-6 bg-white rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-3">Contact Info</h2>
      <p className="text-gray-600 mb-8">
        Stay up to date with Aerosys. Be the first to hear about Aerosys exclusive events and new
        products releases.
      </p>

      <div className="space-y-8">
        {/* Phone */}
        <div className="flex items-start">
          <div className="mr-4 text-orange-500 bg-orange-50 p-3 rounded-full">
            <FaPhone className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-medium text-gray-800 text-lg mb-1">Call Us</h3>
            <p className="text-gray-600 hover:text-orange-500 transition-colors">
              <a href="tel:+918210160548">+91 8210160548</a>
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start">
          <div className="mr-4 text-orange-500 bg-orange-50 p-3 rounded-full">
            <FaEnvelope className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-medium text-gray-800 text-lg mb-1">Email Us</h3>
            <p className="text-gray-600 hover:text-orange-500 transition-colors">
              <a href="mailto:info@aerosys.in">info@aerosys.in</a>
            </p>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start">
          <div className="mr-4 text-orange-500 bg-orange-50 p-3 rounded-full">
            <FaMapMarkerAlt className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-medium text-gray-800 text-lg mb-1">Address</h3>
            <p className="text-gray-600">
              Aerosys Aviation India Pvt. Ltd.
              <br />
              B-103, 1st Floor,
              <br />
              Sector 6, Noida,
              <br />
              Uttar Pradesh - 201301
            </p>
          </div>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="mt-12 pt-6 border-t">
        <h3 className="text-xl font-bold mb-4 text-gray-800">Social info</h3>
        <div className="flex space-x-5">
          <a
            href="#"
            className="text-orange-500 hover:text-orange-600 bg-orange-50 p-3 rounded-full transition-all hover:shadow-md"
            aria-label="Facebook"
          >
            <FaFacebookF className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="text-orange-500 hover:text-orange-600 bg-orange-50 p-3 rounded-full transition-all hover:shadow-md"
            aria-label="Instagram"
          >
            <FaInstagram className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="text-orange-500 hover:text-orange-600 bg-orange-50 p-3 rounded-full transition-all hover:shadow-md"
            aria-label="Pinterest"
          >
            <FaPinterestP className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="text-orange-500 hover:text-orange-600 bg-orange-50 p-3 rounded-full transition-all hover:shadow-md"
            aria-label="Twitter"
          >
            <FaXTwitter className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  )
}
