'use client';
import { FaInstagram, FaTwitter, FaPaw } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#fde7cb] p-10 text-blue-950">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Logo */}
        <div className="flex items-start">
          <FaPaw className="text-4xl" />
        </div>

        {/* Company */}
        <div>
          <h3 className="font-bold mb-2">Company</h3>
          <ul className="space-y-1">
            <li><a href="/aboutus" className="hover:underline">About Us</a></li>
            <li><a href="/faqs" className="hover:underline">FAQ</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="font-bold mb-2">Legal</h3>
          <ul className="space-y-1">
            <li><a href="/privacy-policy" className="hover:underline">Privacy Policy</a></li>
            <li><a href="/termsandcondition" className="hover:underline">Terms and Conditions</a></li>
            <li><a href="#" className="hover:underline">Cookie Policy</a></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="font-bold mb-2">Help</h3>
          <ul className="space-y-1">
            <li><a href="/shippinganddelivery" className="hover:underline">Shipping and Delivery</a></li>
            <li><a href="#" className="hover:underline">Returns Policy</a></li>
            <li><a href="#" className="hover:underline">Security and Payment</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-semibold mb-2">Social</h3>
          <div className="flex space-x-6 mt-2">
            <a href="https://www.instagram.com/saadaliabbasi01/" aria-label="Instagram"><FaInstagram size={28} /></a>
            <a href="#" aria-label="Twitter"><FaTwitter size={28} /></a>
           
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-blue-950 mt-10 pt-6 text-center text-sm">
        Copyright © Uizard Pet Store 2021
      </div>
    </footer>
  );
}
