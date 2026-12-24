const TOOLS = [
  ['Models', 'Python, PyTorch, Hugging Face, scikit-learn'],
  ['Web', 'TypeScript, React, Next.js, Node.js, Laravel'],
  ['Data', 'PostgreSQL, MySQL, SQL Server, MongoDB, Redis'],
  ['The rest', 'Git, Docker, Linux, AWS'],
]

export function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="wrap split">
        <h2 id="about-title">About</h2>
        <div>
          <p className="lead">
            I study Information Systems at the University of Information Technology, VNU-HCM, with a GPA of 8.27 out of 10. I started with web apps and
            databases, and ended up in research because I kept asking whether the model was really right.
          </p>
          <dl>
            {TOOLS.map(([term, list]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
