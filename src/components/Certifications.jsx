import siteConfig from "../config/siteConfig";

export default function Certifications() {
  const certs = siteConfig.certifications;

  return (
    <section id="certifications" className="bg-gray-50 py-16 scroll-mt-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Certifications</h2>
        <div className="grid sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-8">
          {certs.map((c, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow p-4 hover:shadow-md transition">
              <img src={c.image} alt={c.title} className="rounded-lg border" />
              <h3 className="mt-4 font-semibold">{c.title}</h3>
              <p className="text-sm text-gray-600">{c.issuer} • {c.year}</p>
              {c.verifyUrl !== "#" && (
                <a href={c.verifyUrl} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                  Verify
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
