import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { useForm, ValidationError } from "@formspree/react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const [state, handleSubmit] = useForm("mlgwldwq");

  // ✅ Proper success handling
  useEffect(() => {
    if (state.succeeded) {
      toast.success("Message sent successfully!");
    }
  }, [state.succeeded]);

  return (
    <section id="contact" className="py-20 px-4" ref={ref}>
      <div className="max-w-4xl mx-auto">

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="bg-slate-800/30 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50"
        >
          
          {/* First & Last Name */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="firstName" className="block text-slate-300 mb-2">
                First Name *
              </label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="John"
              />
              <ValidationError
                prefix="First Name"
                field="firstName"
                errors={state.errors}
                className="text-red-400 text-sm mt-1"
              />
            </div>

            <div>
              <label htmlFor="lastName" className="block text-slate-300 mb-2">
                Last Name *
              </label>
              <input
                id="lastName"
                type="text"
                name="lastName"
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="Doe"
              />
              <ValidationError
                prefix="Last Name"
                field="lastName"
                errors={state.errors}
                className="text-red-400 text-sm mt-1"
              />
            </div>
          </div>

          {/* Email */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-slate-300 mb-2">
              Email *
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="john@example.com"
            />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
              className="text-red-400 text-sm mt-1"
            />
          </div>

          {/* Phone (Optional) */}
          <div className="mb-6">
            <label htmlFor="phone" className="block text-slate-300 mb-2">
              Phone (Optional)
            </label>
            <input
              id="phone"
              type="tel"
              name="phone"
              className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="+91 9876543210"
            />
          </div>

          {/* Message */}
          <div className="mb-6">
            <label htmlFor="message" className="block text-slate-300 mb-2">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
              placeholder="Tell me about your project..."
            />
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
              className="text-red-400 text-sm mt-1"
            />
          </div>

          {/* Hidden Subject Field */}
          <input
            type="hidden"
            name="_subject"
            value="New Portfolio Contact Message"
          />

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={state.submitting}
            whileHover={{ scale: state.submitting ? 1 : 1.02 }}
            whileTap={{ scale: state.submitting ? 1 : 0.98 }}
            className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-white font-medium shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {state.submitting ? (
              "Sending..."
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Message
              </>
            )}
          </motion.button>

        </motion.form>
      </div>
    </section>
  );
}
