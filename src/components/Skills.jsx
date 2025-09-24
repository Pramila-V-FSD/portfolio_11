export default function Skills() {
  return (
    <section id="skills" className="bg-gray-50 py-16 scroll-mt-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Technical Skills</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow p-6 hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3">Frontend</h3>
            <p>HTML, CSS, JavaScript, React, TailwindCSS, React Router</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3">Backend</h3>
            <p>Node.js, Express.js, REST APIs</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6 hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-3">Databases</h3>
            <p>MongoDB, MySQL</p>
          </div>
        </div>
      </div>
    </section>
  );
}
