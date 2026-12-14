import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const profile = {
  name: "Habibullah Bahar",
  title: "CSE Student & Aspiring Full-Stack Developer",
  bio: "I am a 2nd year Computer Science and Engineering student. I love building web applications and learning how things work behind the scenes.",
  image: "/profile.png",
  email: "bahar.dev2025@gmail.com",
  phone: "01703321082",
  github: "https://github.com/Habibullah-Bahar",
  linkedin: "https://www.linkedin.com/in/habibullah-bahar-a3531b415/",
};

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Git & GitHub",
];

const projects = [
  {
    title: "MERN Authentication System",
    description:
      "A full authentication system with email OTP verification, login, logout and password reset using JWT cookies.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind"],
    link: "https://github.com/Habibullah-Bahar/Mern-Authentication",
  },
  {
    title: "FOODY MERN Restaurant",
    description: "Write a short description of your project here.",
    tech: ["React", "Express"],
    link: "https://github.com/Habibullah-Bahar/FOODY-MERN-Restaurant",
  },
  {
    title: "Tour and Travel",
    description:
      "A modern, responsive tour and travel website built with React. Explore destinations, read travel blogs, and discover places with smooth scroll animations and a clean user interface.",
    tech: ["JavaScript", "CSS"],
    link: "https://github.com/Habibullah-Bahar/Tour-and-Travel-react-ui",
  },
  {
    title: "Car Rental",
    description:
      "A modern, responsive car rental web interface built with React. Users can browse available cars, view details, and explore rental options through a clean and simple UI.",
    tech: ["JavaScript", "CSS"],
    link: "https://github.com/Habibullah-Bahar/Car-Rental-react-ui",
  },
  {
    title: "Book Shop",
    description:
      "A modern, responsive book shop web interface built with React. Users can browse books, view details, and add their favorite titles to the cart through a clean and simple UI.",
    tech: ["JavaScript", "CSS"],
    link: "https://github.com/Habibullah-Bahar/Book-Shop-react-ui",
  },
  {
    title: "Restaurant",
    description:
      "A modern, responsive restaurant website interface built with React. Visitors can explore the menu, learn about the restaurant, and get in touch, all through a clean and appealing UI.",
    tech: ["JavaScript", "CSS"],
    link: "https://github.com/Habibullah-Bahar/Restaurant-react-ui",
  },
  {
    title: "E shop",
    description:
      "A modern and responsive e-commerce website built with React. This project focuses on creating an attractive shopping interface with a clean layout, reusable components, and a smooth user experience.",
    tech: ["JavaScript", "CSS"],
    link: "https://github.com/Habibullah-Bahar/Eshop-react-ui",
  },
  {
    title: "SHOPSY",
    description:
      "A modern and responsive e-commerce user interface built with React. This project focuses on a clean design, reusable components, and a smooth shopping experience.",
    tech: ["JavaScript", "CSS"],
    link: "https://github.com/Habibullah-Bahar/SHOPSY-react-ui",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);

    try {
      await logout();
      toast.success("Logged out successfully.");
      navigate("/login");
    } catch (error) {
      if (error.response) toast.error(error.response.data.message);
      else toast.error("Server is not responding.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 font-mono text-gray-800">
      <nav className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-lg font-bold text-indigo-600">
            {profile.name.split(" ")[0]}
            <span className="text-purple-500">.dev</span>
          </span>

          <div className="hidden items-center gap-6 text-sm md:flex">
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#skills" className="hover:text-indigo-600">Skills</a>
            <a href="#projects" className="hover:text-indigo-600">Projects</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-gray-500 sm:block">
              Hi, {user.name}
            </span>
            <button
              onClick={handleLogout}
              disabled={loading}
              className="cursor-pointer rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "..." : "Logout"}
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6">
        <section className="flex flex-col items-center py-20 text-center">
          <img
            src={profile.image}
            alt={profile.name}
            className="h-44 w-44 rounded-full border-4 border-white object-cover object-top shadow-xl shadow-indigo-300"
          />

          <p className="mt-6 text-sm text-indigo-600">Hello, I am</p>
          <h1 className="mt-2 text-4xl font-bold sm:text-5xl">{profile.name}</h1>
          <p className="mt-3 text-lg text-gray-500">{profile.title}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-80"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-300 transition hover:opacity-90"
            >
              LinkedIn
            </a>
          </div>
        </section>

        <section id="about" className="py-16">
          <h2 className="text-center text-3xl font-bold">About me</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-gray-500">
            {profile.bio}
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 text-center shadow-lg shadow-indigo-100">
              <p className="text-3xl font-bold text-indigo-600">2nd</p>
              <p className="mt-1 text-sm text-gray-500">Year</p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center shadow-lg shadow-indigo-100">
              <p className="text-3xl font-bold text-indigo-600">CSE</p>
              <p className="mt-1 text-sm text-gray-500">Department</p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center shadow-lg shadow-indigo-100">
              <p className="text-3xl font-bold text-indigo-600">MERN</p>
              <p className="mt-1 text-sm text-gray-500">Focus</p>
            </div>
          </div>
        </section>

        <section id="skills" className="py-16">
          <h2 className="text-center text-3xl font-bold">Skills</h2>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-indigo-200 bg-white px-5 py-2 text-sm font-medium text-indigo-700 shadow-sm transition hover:bg-indigo-50"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section id="projects" className="py-16">
          <h2 className="text-center text-3xl font-bold">Projects</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.title}
                className="flex flex-col rounded-2xl bg-white p-6 shadow-lg shadow-indigo-100 transition hover:-translate-y-1"
              >
                <h3 className="text-lg font-bold">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm text-gray-500">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-indigo-50 px-2 py-1 text-xs text-indigo-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 text-sm font-semibold text-indigo-600 hover:underline"
                >
                  View on GitHub →
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="py-16">
          <div className="rounded-3xl bg-linear-to-r from-indigo-600 to-purple-600 p-10 text-center text-white shadow-2xl shadow-indigo-300">
            <h2 className="text-3xl font-bold">Let's connect</h2>
            <p className="mt-3 text-indigo-100">
              Open to learning, collaborating and building new things.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a
                href={"mailto:" + profile.email}
                className="rounded-2xl bg-white/10 px-6 py-5 transition hover:bg-white/20"
              >
                <p className="text-xs text-indigo-200">Email</p>
                <p className="mt-1 text-sm font-semibold break-all">
                  {profile.email}
                </p>
              </a>

              <a
                href={"tel:" + profile.phone}
                className="rounded-2xl bg-white/10 px-6 py-5 transition hover:bg-white/20"
              >
                <p className="text-xs text-indigo-200">Mobile</p>
                <p className="mt-1 text-sm font-semibold">{profile.phone}</p>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-600 transition hover:opacity-90"
              >
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;