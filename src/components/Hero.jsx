import profilePic from "../assets/image.jpg";
import siteConfig from "../config/siteConfig";

export default function Hero() {
  return (
    <section id="hero" className="min-h-[75vh] flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-blue-50 to-blue-100 text-center px-6 scroll-mt-24">
      <div className="mb-6 md:mb-0 md:mr-10">
        <img
          src={profilePic}
          alt={siteConfig.name}
          className="w-40 h-40 md:w-60 md:h-60 rounded-full object-cover border-4 border-blue-200 shadow-md"
        />
      </div>

      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
          Hi, I’m <span className="text-blue-600">{siteConfig.name}</span> 👋
        </h1>
        <p className="mt-4 text-xl text-gray-700">{siteConfig.title}</p>
        <p className="max-w-2xl mt-4 text-gray-600">
          Passionate about building scalable apps and solving real-world problems.
        </p>
      </div>
    </section>
  );
}
