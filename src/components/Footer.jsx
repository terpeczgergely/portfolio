import React from "react";

const Footer = () => {
  return (
    <footer className="bg-stone-800 text-white py-8">
      <div className="container mx-auto px-6 text-center">
        <p>
          © {new Date().getFullYear()} Terpecz Gergely. Built with React &
          Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
