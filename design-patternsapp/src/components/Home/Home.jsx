import React from "react";
import { ArrowDownRight, ArrowRight, BookOpen, Boxes, BrainCircuit, Code2, Layers3, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import "./Home.css";

const highlights = [
  { icon: <Boxes size={21} />, number: "23", title: "classic patterns", description: "The complete Gang of Four collection, organized by intent." },
  { icon: <Code2 size={21} />, number: "01", title: "learn by example", description: "Practical code and diagrams that make each idea click." },
  { icon: <BrainCircuit size={21} />, number: "∞", title: "build better instincts", description: "Connect the concepts to real systems and design decisions." },
];

export default function Homepage() {
  return (
    <div className="home-page">
      <section className="hero-section page-container">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14} /> A FIELD GUIDE FOR SOFTWARE DESIGN</div>
          <h1>Better software<br />starts with <span>better patterns.</span></h1>
          <p className="hero-description">Explore the ideas behind maintainable, flexible software. Learn the patterns, see them in action, and know when to use them.</p>
          <div className="hero-actions">
            <Link className="button-primary" to="/patterns">Explore the patterns <ArrowRight size={17} /></Link>
            <Link className="button-secondary" to="/casestudy">See real-world examples <ArrowDownRight size={17} /></Link>
          </div>
          <div className="hero-note"><span className="status-dot" /> A hands-on guide to the 23 GoF patterns</div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of connected software components" role="img">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-node node-top"><Layers3 size={19} /><span>STRUCTURE</span></div>
          <div className="art-node node-left"><Code2 size={19} /><span>BEHAVIOR</span></div>
          <div className="art-node node-right"><Boxes size={19} /><span>CREATION</span></div>
          <div className="art-core"><BookOpen size={31} /><span>DESIGN<br />PATTERNS</span></div>
          <div className="art-caption">Good design is a reusable idea.</div>
        </div>
      </section>

      <section className="highlights-section page-container" aria-label="What you will find">
        {highlights.map((item) => (
          <article className="highlight-card" key={item.title}>
            <div className="highlight-icon">{item.icon}</div>
            <div><div className="highlight-kicker">{item.number} <span>{item.title}</span></div><p>{item.description}</p></div>
          </article>
        ))}
      </section>

      <section className="learning-section page-container">
        <div className="section-heading">
          <div><div className="eyebrow">YOUR NEXT DESIGN BREAKTHROUGH</div><h2>From concept to confident code.</h2></div>
          <p>Build your understanding one clear, practical lesson at a time.</p>
        </div>
        <div className="learning-grid">
          <Link className="learning-card patterns-card" to="/patterns">
            <span className="learning-index">01 / THE LIBRARY</span><span className="learning-icon"><Boxes size={22} /></span>
            <h3>Explore the patterns</h3><p>Browse creational, structural, and behavioral patterns with examples and diagrams.</p>
            <span className="card-link">Browse all patterns <ArrowRight size={16} /></span>
          </Link>
          <Link className="learning-card case-card" to="/casestudy">
            <span className="learning-index">02 / IN THE WILD</span><span className="learning-icon"><Layers3 size={22} /></span>
            <h3>See them in systems</h3><p>Discover how pattern thinking can shape familiar, real-world applications.</p>
            <span className="card-link">Read case studies <ArrowRight size={16} /></span>
          </Link>
          <Link className="learning-card quiz-card" to="/quiz">
            <span className="learning-index">03 / YOUR TURN</span><span className="learning-icon"><BrainCircuit size={22} /></span>
            <h3>Check your instincts</h3><p>Put your knowledge to work with a quick interactive design-pattern quiz.</p>
            <span className="card-link">Take the quiz <ArrowRight size={16} /></span>
          </Link>
        </div>
      </section>
      <div className="home-bottom-space" />
    </div>
  );
}
