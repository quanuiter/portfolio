import { TrapChart } from './trap-chart'
import { TrapGame } from './trap-game'

const REPO = 'https://github.com/quanuiter/NLI'

export function Nli() {
  return (
    <section id="nli" className="nli" aria-labelledby="nli-title">
      <div className="wrap">
        <div className="nli-head">
          <h2 id="nli-title">NLI</h2>
          <div>
            <p className="lead">
              Natural language inference in Vietnamese: read two sentences, decide whether the second one follows. Easy for you. Play against six
              models on pairs that were written to fool them.
            </p>
            <p className="links">
              <a className="button" href="#nli-results">
                Skip to results
              </a>
              <a className="button" href="#work">
                Skip to more work
              </a>
            </p>
          </div>
        </div>
        <TrapGame />

        <div id="nli-results" className="split nli-gap">
          <h3 className="big">They learned a shortcut, not the language</h3>
          <div>
            <p>
              On ordinary pairs, PhoBERT gets 76.6% right. On trap pairs it gets 28.0%, which is worse than picking at random. All four models trained
              on ordinary pairs fall through that floor.
            </p>
            <p>
              Part of the reason: sentences that share many words usually do agree. A tiny model that sees only five surface features and no meaning
              scores 53.5% on ordinary pairs, and 21.4% on traps.
            </p>
          </div>
        </div>
        <TrapChart />

        <div className="findings-pair nli-gap">
          <div>
            <h3>Unlearning the shortcut</h3>
            <p>
              Training PhoBERT beside a model that knows only the shortcut lifts it from <b>28.0% to 32.8%</b> on traps, and costs 0.6 points on
              ordinary pairs. Training on trap pairs instead gets it to 44.4%. Nothing we tried passed 50%.
            </p>
          </div>
          <div>
            <h3>What I built</h3>
            <p>
              A two-person project for the NLP course at UIT, with Trương Thanh Quang. I wrote the shared code and the embedding, BiLSTM, PhoBERT and
              XLM-R models. PyTorch, Hugging Face, three seeds for every trained neural model.
            </p>
          </div>
        </div>

        <div className="credits nli-gap">
          <p>
            Game pairs come from <a href="https://huggingface.co/datasets/uitnlp/ViANLI">ViANLI</a> (Huynh, Nguyen and Nguyen, CC BY-NC-SA 4.0). I
            chose five that trip models up. English translations are mine.
          </p>
          <p className="links">
            <a className="button solid" href={`${REPO}/blob/main/docs/BaoCao_NLI.pdf`}>
              Read the report (Vietnamese)
            </a>
            <a className="button" href={REPO}>
              NLI on GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
