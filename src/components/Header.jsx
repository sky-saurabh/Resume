import { FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";

function Header() {
  return (
    <div className="resume-header relative overflow-hidden rounded-2xl border border-cyan-200/70 bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 px-5 py-7 text-center text-white shadow-lg shadow-cyan-900/20">
      <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />

      <h1 className="resume-name text-3xl font-bold tracking-wide sm:text-4xl">
        Saurabh Yadav
      </h1>

      <p className="resume-subtitle mt-2 text-sm font-medium uppercase tracking-[0.22em] text-cyan-200">
        Web Developer
      </p>

      <div className="resume-contact mt-5 flex flex-wrap justify-center gap-2 text-sm text-cyan-50">
        <a className="contact-chip" href="mailto:saurabhyadav180404@gmail.com">
          <FiMail />
          saurabhyadav180404@gmail.com
        </a>

        <a
          className="contact-chip"
          href="https://wa.me/917249642148"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FiPhone />
          +91 7249642148
        </a>

        <a
          className="contact-chip"
          href="https://github.com/sky-saurabh"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FiGithub />
          github.com/sky-saurabh
        </a>

        <a
          className="contact-chip"
          href="https://www.linkedin.com/in/saurabh-yadav182631"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FiLinkedin />
          linkedin.com/in/saurabh-yadav182631
        </a>
      </div>
    </div>
  );
}

export default Header;
