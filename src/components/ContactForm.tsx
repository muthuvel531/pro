
import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

import firebase from 'firebase/compat/app';
import 'firebase/compat/database';


// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCe1M54WqCI622ol-4tnZ_RnvZs2I1O0Fk",
  authDomain: "data-b4764.firebaseapp.com",
  databaseURL: "https://data-b4764-default-rtdb.firebaseio.com",
  projectId: "data-b4764",
  storageBucket: "data-b4764.firebasestorage.app",
  messagingSenderId: "168891754419",
  appId: "1:168891754419:web:433f0e3eedb50f1ba7cdc6"
};

// Initialize Firebase
if (firebase.apps.length === 0) {
  firebase.initializeApp(firebaseConfig);
}

const database = firebase.database();

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter a message.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);

      await database.ref('contactMessages').push({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        createdAt: new Date().toISOString(),
      });

      setErrors({});
      setIsSubmitted(true);

      setFormData({
        name: '',
        email: '',
        message: '',
      });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);

    } catch (error) {
      console.error('Firebase Error:', error);
      alert('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-neutral-950 text-white"
    >
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* <div className="max-w-lg mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-8">
          Contact Me
        </h2> */}
         <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-orange-500 text-xs font-bold uppercase tracking-widest bg-orange-500/10 px-3 py-1 rounded-full">
            Inquiry
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 uppercase tracking-tight" style={{ fontFamily: "'Anton', sans-serif" }}>
            Let's Make <span className="text-orange-500">Contact</span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto mt-4 text-sm sm:text-base leading-relaxed">
            Interested in starting a project or discussing a custom commission? Drop me a message below.
          </p>
        </div>

        {isSubmitted ? (
          <div className="text-center">
            <CheckCircle
              size={60}
              className="mx-auto text-green-500"
            />
            <h3 className="mt-4 text-2xl font-bold">
              Message Received!
            </h3>
            <p className="mt-2 text-neutral-400">
              Thank you for contacting me.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-neutral-900 border border-neutral-700 outline-none"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-neutral-900 border border-neutral-700 outline-none"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <textarea
                rows={5}
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-neutral-900 border border-neutral-700 outline-none resize-none"
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-orange-500 rounded-lg flex items-center justify-center gap-2 hover:bg-orange-600 transition"
            >
              <Send size={18} />
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

