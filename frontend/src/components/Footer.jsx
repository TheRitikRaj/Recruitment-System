import React from 'react';

const Footer = () => (
  <footer className="border-t border-line bg-paper">
    <div className="mx-auto max-w-6xl px-5 py-8 text-center text-xs text-slate">
      <p className="font-mono">© {new Date().getFullYear()} Ledger Recruitment — every application, accounted for.</p>
    </div>
  </footer>
);

export default Footer;
