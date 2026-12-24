const PROJECTS = [
  {
    name: 'Cancer data warehouse',
    text: '10,000 synthetic patient records through an SSIS pipeline into a 9-table snowflake schema, then an OLAP cube, Power BI reports and a survival model.',
    tech: 'SQL Server, SSIS, SSAS, Power BI, scikit-learn',
    code: 'https://github.com/quanuiter/cancer-data-warehouse-analytics',
  },
  {
    name: 'RON-95 forecast',
    text: 'Weekly petrol prices in Vietnam, 378 data points, seven models. Linear regression beat the LSTM and everything else, with a 1.70% error.',
    tech: 'Python, XGBoost, ARIMAX, LSTM, GRU',
    code: 'https://github.com/quanuiter/Ron95_Predict',
  },
  {
    name: 'Gia Phả',
    text: 'A family tree you can edit together. It works out what to call each relative in Vietnamese and keeps anniversaries on the lunar calendar.',
    tech: 'React, React Flow, Node.js, Prisma, MySQL',
    code: 'https://github.com/quanuiter/GiaPhaA',
    demo: 'https://gia-pha-a.vercel.app',
  },
  {
    name: 'Document chatbot',
    text: 'Answers questions from company PDFs and shows the passage it used. If the answer isn’t in the documents, it says so.',
    tech: 'LangChain, local embeddings, Gemini, Streamlit',
    code: 'https://github.com/quanuiter/RAG_Chatbot',
  },
  {
    name: '666words',
    text: 'Write something anonymously, in 666 words or fewer. No account, no personal data, one link to share.',
    tech: 'Next.js, TypeScript, Supabase',
    code: 'https://github.com/quanuiter/666words',
  },
  {
    name: 'FishShop',
    text: 'An online shop for anglers, with checkout, an admin side for stock and orders, and a shared log for showing off your catch.',
    tech: 'Laravel, PHP, MySQL, Tailwind CSS',
    code: 'https://github.com/quanuiter/fishshop',
  },
  {
    name: 'TalentHub',
    text: 'Recruiters post jobs, candidates apply with a CV, and both sides can follow what happens next.',
    tech: 'React, Express, MongoDB',
    code: 'https://github.com/quanuiter/TalentHub',
  },
]

export function Work() {
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title">More work</h2>
        <ul>
          {PROJECTS.map((p) => (
            <li key={p.name}>
              <h3>
                <a href={p.code}>{p.name}</a>
              </h3>
              <div>
                <p>{p.text}</p>
                <p className="tech">{p.tech}</p>
              </div>
              <p className="work-links">
                <a href={p.code} aria-label={`${p.name} code on GitHub`}>
                  Code
                </a>
                {p.demo && (
                  <a href={p.demo} aria-label={`${p.name} live demo`}>
                    Live demo
                  </a>
                )}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
