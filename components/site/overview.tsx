const SLEEP = 'https://github.com/quanuiter/SleepTCN'
const NLI = 'https://github.com/quanuiter/NLI'

const ROWS = [
  {
    name: 'Career',
    text: 'AI engineer intern at AI POWER, then at Bosch.',
    tech: '',
    links: [['See the career', '#career']],
  },
  {
    name: 'SleepTCN',
    text: 'Reads one EEG channel and scores a whole night of sleep. On 500 people it had never seen, it beat the baseline I reproduced by 0.047 macro-F1, with a tenth of the training time. I’m first author of the manuscript.',
    tech: 'PyTorch, ResNet-1D, TCN, signal processing',
    links: [
      ['Live demo', 'https://sleeptcn.streamlit.app/'],
      ['Walk through the night', '#sleeptcn'],
      ['Results', '#sleep-results'],
      ['Manuscript', `${SLEEP}/blob/main/Reports/output/pdf/SleepTCN_Scientific_Article_EN.pdf`],
      ['Code', SLEEP],
    ],
  },
  {
    name: 'NLI',
    text: 'Do language models understand Vietnamese, or just match words? PhoBERT drops from 76.6% to 28.0% when the sentences are written as traps. I built the shared code and four of the model families.',
    tech: 'PyTorch, Hugging Face, PhoBERT, XLM-R',
    links: [
      ['Play against the models', '#nli'],
      ['Results', '#nli-results'],
      ['Report', `${NLI}/blob/main/docs/BaoCao_NLI.pdf`],
      ['Code', NLI],
    ],
  },
  {
    name: 'And three more',
    text: 'A data warehouse, a petrol price forecast and a family tree web app.',
    tech: 'SQL Server, Power BI, Python, React, Node.js',
    links: [['See all three', '#work']],
  },
]

/** Everything a visitor in a hurry needs, before the long scroll starts. */
export function Overview() {
  return (
    <section id="overview" className="overview" aria-labelledby="overview-title">
      <div className="wrap">
        <h2 id="overview-title" className="big">
          Before you fall asleep, the short version
        </h2>
        <ul>
          {ROWS.map((row) => (
            <li key={row.name}>
              <h3>{row.name}</h3>
              <div>
                <p>{row.text}</p>
                {row.tech && <p className="overview-tech">{row.tech}</p>}
              </div>
              <p className="overview-links">
                {row.links.map(([label, href]) => (
                  <a key={label} href={href} aria-label={`${row.name}: ${label}`}>
                    {label}
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
