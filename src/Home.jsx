import { Link } from "react-router-dom";
import { useState } from "react";
import profileImg from "./assets/Karthiga-G.jpeg";
import "./Home.css";

export default function Home() {
    const [imgFailed, setImgFailed] = useState(false);

    return (
        <section id="home" className="hero">
            <div className="container hero-grid">
                <div className="hero-text">
                    <div className="badge">
                        <span className="dot"></span>
                        4+ Years Experience • AEM 6.5 &amp; Full Stack
                    </div>

                    <h1>
                        Hi, I&apos;m <span className="highlight">Karthiga G</span>
                        <br />
                        AEM &amp; Full Stack Developer
                    </h1>

                    <p className="summary">
                        AEM Full Stack Developer with 4+ years of experience developing,
                        customizing, and maintaining enterprise web applications using{" "}
                        <strong>Adobe Experience Manager (AEM 6.5)</strong>,{" "}
                        <strong>Java Sling Models</strong>, and pixel-perfect responsive
                        frontends with <strong>React, JavaScript, HTML5, and SCSS</strong>.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/projects" className="btn btn-primary">
                            View Enterprise Project
                        </Link>
                        <Link to="/contact" className="btn btn-outline">
                            Get In Touch
                        </Link>
                    </div>

                    <div className="stats-row">
                        <div className="stat-box">
                            <strong>4+ Yrs</strong>
                            <span>Enterprise IT Experience</span>
                        </div>
                        <div className="stat-box">
                            <strong>AEM 6.5</strong>
                            <span>Sling Models &amp; Servlets</span>
                        </div>
                        <div className="stat-box">
                            <strong>BFSI</strong>
                            <span>Banking Domain Delivery</span>
                        </div>
                    </div>
                </div>

                <div className="hero-image-area">
                    <div className="photo-card">
                        {!imgFailed ? (
                            <img
                                src={profileImg}
                                alt="Karthiga G - AEM Full Stack Developer"
                                className="profile-img"
                                onError={() => setImgFailed(true)}
                            />
                        ) : (
                            <div className="profile-img profile-fallback" aria-label="Karthiga G">
                                KG
                            </div>
                        )}
                        <div className="floating-chip chip-1">⚡ AEM 6.5 / Java</div>
                        <div className="floating-chip chip-2">⚛️ React &amp; Redux</div>
                    </div>
                </div>
            </div>
        </section>
    );
}