import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-600 text-white py-4">
      <div className="container mx-auto px-6 text-center">
        <p>
          © {new Date().getFullYear()} <span className="font-bold">Gergely Terpecz</span>. Built with React &
          Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
