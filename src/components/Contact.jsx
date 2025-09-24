import siteConfig from "../config/siteConfig";

export default function Contact() {
  return (
    <section id="contact" className="bg-gray-100 py-16 scroll-mt-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
        <form action={siteConfig.formspreeAction} method="POST"
          className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md space-y-4">
          <input type="text" name="name" placeholder="Your Name" className="w-full p-3 border rounded" required />
          <input type="email" name="email" placeholder="Your Email" className="w-full p-3 border rounded" required />
          <textarea name="message" rows="5" placeholder="Your Message" className="w-full p-3 border rounded" required></textarea>
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">Send</button>
        </form>
        <div className="mt-6">
          <p><strong>Email:</strong> {siteConfig.email}</p>
          <p><strong>Location:</strong> {siteConfig.location}</p>
        </div>
      </div>
    </section>
  );
}
