import React from "react";

const Projects = () => {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="projects-container">
        
        <div className="project-card">
          <h3>E-commerce Review Sentiment Analysis</h3>
          <p className="tech">Python | Machine Learning | NLP</p>
          <p className="desc">
            Built a machine learning model to analyze customer reviews and
            classify them as positive, negative, or neutral. Implemented
            text preprocessing, TF-IDF feature extraction, and trained
            multiple ML models to select the best-performing classifier.
          </p>
        </div>

        <div className="project-card">
          <h3>Smart Hospital Management System</h3>
          <p className="tech">HTML | CSS | JavaScript | PHP | MySQL</p>
          <p className="desc">
            Developed a web-based system to manage hospital appointments,
            patient queues, and bed allocation in real time. Designed
            secure authentication and optimized workflows to reduce
            patient waiting time and manual errors.
          </p>
        </div>

        <div className="project-card">
          <h3>Travel & Tour Management System</h3>
          <p className="tech">Web Application Development</p>
          <p className="desc">
            Created a responsive travel booking platform with secure user
            login and dynamic package management. Improved user experience
            through intuitive UI design and real-time database integration.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Projects;
