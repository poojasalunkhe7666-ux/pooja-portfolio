import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        "service_o69kihm",
        "template_p4209s9",
        form.current,
        "wnyPNSOSBXaO9qGKz"
      )
      .then(() => {
        setStatus("Message sent successfully! Thank you ❤️");
        form.current.reset();
      })
      .catch((error) => {
  console.log("EmailJS Error:", error);
  setStatus(
    error.text || "Something went wrong. Please try again."
  );
})
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section id="contact" className="bg-[#080b18] px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">

        <div className="mb-14 text-center">
          <p className="mb-3 font-semibold tracking-[4px] text-purple-400">
            GET IN TOUCH
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Contact <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          <p className="mt-4 text-gray-400">
            Have an opportunity or want to connect? Feel free to reach out.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl">

            <h3 className="mb-6 text-2xl font-bold">
              Let's Connect!
            </h3>

            <p className="mb-8 leading-relaxed text-gray-400">
              I am always interested in learning new technologies,
              exploring opportunities and connecting with people
              in the IT field.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-purple-500/20 p-4 text-2xl">📧</div>
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="font-medium">poojasalunkhe7666@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-purple-500/20 p-4 text-2xl">💼</div>
                <div>
                  <p className="text-sm text-gray-400">LinkedIn</p>
                  <p className="font-medium">Coming Soon</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-purple-500/20 p-4 text-2xl">💻</div>
                <div>
                  <p className="text-sm text-gray-400">GitHub</p>
                  <p className="font-medium">Coming Soon</p>
                </div>
              </div>

            </div>
          </div>

          <form
            ref={form}
            onSubmit={sendEmail}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl"
          >

            <h3 className="mb-6 text-2xl font-bold">
              Send Me a Message
            </h3>

            <div className="space-y-5">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-purple-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-purple-400"
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                required
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-purple-400"
              ></textarea>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 py-4 font-semibold shadow-lg shadow-purple-500/20 transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message ✉️"}
              </button>

              {status && (
                <p className="text-center text-sm text-purple-300">
                  {status}
                </p>
              )}

            </div>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;