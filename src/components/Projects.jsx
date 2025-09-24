export default function Projects() {
  const projects = [
    {
      title: "College Placement Management System",
      desc: "Streamlined placement processes for 500+ students with dashboards, scheduling, and real-time sync.",
      tech: "MERN, TailwindCSS, REST APIs",
      frontend: "https://github.com/Pramila-V-FSD/college-placement-frontendcode",
      backend: "https://github.com/Pramila-V-FSD/clg-placementproject-backend",
      live: "https://famous-dieffenbachia-69701c.netlify.app/",
    },
    {
      title: "Personal Notes Application",
      desc: "Create, edit, delete, and store notes. CRUD + API integration.",
      tech: "MERN, TailwindCSS, REST APIs",
      frontend: "https://github.com/Pramila-V-FSD/Notes_project_Frontend",
      backend: "https://github.com/Pramila-V-FSD/Notes_project_backend",
      live: "https://mynottebok.onrender.com/2qqq3wq2w223",
    },
    {
      title: "Expenses Tracker Application",
      desc: "Track expenses/incomes with charts (Chart.js).",
      tech: "MERN, TailwindCSS, REST APIs",
      frontend: "https://github.com/Pramila-V-FSD/Expenses-Frontend-1",
      backend: "https://github.com/Pramila-V-FSD/Expenses-Backend-1",
      live: "https://expensify-yusha.netlify.app/",
    },
  ];

  return (
    <section id="projects" className="container mx-auto px-4 py-16 scroll-mt-24">
      <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <div key={i} className="bg-white shadow rounded-xl p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-gray-600">{p.desc}</p>
            <p className="mt-2 text-sm text-gray-500">Tech: {p.tech}</p>
            <div className="mt-4 flex gap-4">
              <a href={p.frontend} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">Frontend</a>
              <a href={p.backend} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">Backend</a>
              <a href={p.live} target="_blank" rel="noreferrer" className="text-green-700 hover:underline">Live</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
