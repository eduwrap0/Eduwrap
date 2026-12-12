export function CareerLearningSection() {
  return (
    <section className="career-learning-section" aria-label="Learning and career guidance">
      <div className="container">
        <div className="career-learning-grid">
          <article className="career-learning-card career-learning-card-primary">
            <div className="career-learning-card-header">
              <span className="career-learning-icon" aria-hidden="true"><i className="fa fa-laptop" /></span>
              <span className="career-learning-label">Flexible learning</span>
            </div>
            <h4>Learn Today. <span>Use Your Skills Tomorrow.</span></h4>
            <p>
              Busy with college or work? Learn at your own pace with Eduwrap, either at our computer center in Zirakpur, close to Chandigarh and Mohali, or online from home.
            </p>
            <p>
              You'll start with the basics and practise through short tasks and projects, making our IT and software courses a good first step towards a career in technology.
            </p>
          </article>

          <article className="career-learning-card career-learning-card-secondary">
            <div className="career-learning-card-header">
              <span className="career-learning-icon" aria-hidden="true"><i className="fa fa-briefcase" /></span>
              <span className="career-learning-label">Career Growth</span>
            </div>
            <div className="career-learning-title">Your Career. Your Choice. <span>Your Next Step.</span></div>
            <p>
              Choose a course that matches your interests and career plans, develop real-world job skills through practical training and projects, and learn with expert guidance.
            </p>
            <p>
              Our job-oriented courses keep you focused on your goals, while resume-building and interview support help you take the next step with confidence.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
