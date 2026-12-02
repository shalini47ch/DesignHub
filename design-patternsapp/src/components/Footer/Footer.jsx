import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>DesignHub <span className="footer-muted">· A field guide to thoughtful software design</span></span>
        <Link to="/patterns">Keep exploring <ArrowUpRight size={15} /></Link>
      </div>
    </footer>
  );
}
