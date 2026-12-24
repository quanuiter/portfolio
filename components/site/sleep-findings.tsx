import { FilterWipe } from './filter-wipe'
import { NightRace } from './night-race'

const REPO = 'https://github.com/quanuiter/SleepTCN'

export function SleepFindings() {
  return (
    <section id="sleep-results" className="findings" aria-label="SleepTCN results">
      <div className="wrap">
        <div className="split">
          <h3 className="big">The median night, not the best one</h3>
          <p>
            Both models score the same recording at the speed I measured on one laptop thread. I picked the middle night out of 153. The baseline
            actually matches more epochs here (87.4% against 85.6%). SleepTCN wins on macro-F1, which counts rare stages as much as common ones.
          </p>
        </div>
        <NightRace />

        <div className="split findings-gap">
          <h3 className="big"><span>The filter travelled.</span> <span>The architecture didn’t.</span></h3>
          <div>
            <p>
              We published three hypotheses first, then ran the models on 500 people from another study they had never seen. SleepTCN beat the
              reproduced baseline by <b className="nowrap">0.047 macro-F1</b> (95% CI 0.040 to 0.053), and all three hypotheses held.
            </p>
            <p>
              Without the band-pass filter, the same network scored about level with the baseline. A plain old filter did most of the work. Drag to see
              what it removes.
            </p>
          </div>
        </div>
        <FilterWipe />

        <div className="findings-pair findings-gap">
          <div>
            <h3>Ten times less training</h3>
            <dl className="hours">
              <div style={{ '--share': 1 } as React.CSSProperties}>
                <dt>Baseline, 16 networks per fold</dt>
                <dd>33 h 36 min</dd>
              </div>
              <div style={{ '--share': 0.0977 } as React.CSSProperties}>
                <dt>SleepTCN</dt>
                <dd>3 h 17 min</dd>
              </div>
            </dl>
          </div>
          <div>
            <h3>Where it still breaks</h3>
            <p>
              On those 500 people it scored <b>72.7% of deep sleep as N2</b>, and missed 44 minutes of N3 a night on average. The model’s own
              uncertainty doesn’t flag the bad nights. So: a research result, not a medical device.
            </p>
          </div>
        </div>

        <div className="credits findings-gap">
          <p>
            I’m first author of the manuscript, with Pham Thai Son, Tri Nguyen Ho Duy and Tri Nguyen at UIT. PyTorch, ResNet-1D, temporal
            convolutions. Signals from <a href="https://physionet.org/content/sleep-edfx/1.0.0/">Sleep-EDF Expanded</a> on PhysioNet.
          </p>
          <p className="links">
            <a className="button solid" href="https://sleeptcn.streamlit.app/">
              Try the live demo
            </a>
            <a className="button" href={`${REPO}/blob/main/Reports/output/pdf/SleepTCN_Scientific_Article_EN.pdf`}>
              Read the manuscript
            </a>
            <a className="button" href={REPO}>
              SleepTCN on GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
