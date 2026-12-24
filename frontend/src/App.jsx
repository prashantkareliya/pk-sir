import { useEffect, useState } from 'react'
import './App.css'

// All facts below are taken from Mr. Jadeja's own records
// (Gujarat Rajput Sandesh, Sept. 2008; CBI Academy certificates).
const copy = {
  en: {
    title: 'P. K. Jadeja — Website coming soon',
    file: 'File No. PKJ/1977',
    status: 'Status',
    statusValue: 'In preparation',
    initials: 'P. K.',
    surname: 'Jadeja',
    fullName: 'Shri Pravinsinhji Khimubha Jadeja',
    soon: ['Website', 'coming soon.'],
    body:
      'More than three decades of service in the Gujarat Police are being gathered from old files, press clippings and certificates. They will be published here shortly.',
    indexTitle: 'Contents of this file',
    index: [
      ['Service record', 'compiling'],
      ['Press archive', 'scanning'],
      ['Honours & certificates', 'verifying'],
      ['Contact', 'opening soon'],
    ],
    facts: [
      ['35+', 'years in the Gujarat Police'],
      ['104', 'awards & commendations'],
      ['2008', "President's Police Medal"],
    ],
    place: 'Bhachau, Kutch · Gujarat',
    rights: '© 2026 P. K. Jadeja',
    switchTo: 'ગુજરાતીમાં વાંચો',
  },
  gu: {
    title: 'પી. કે. જાડેજા — વેબસાઇટ ટૂંક સમયમાં',
    file: 'ફાઇલ નં. PKJ/1977',
    status: 'સ્થિતિ',
    statusValue: 'તૈયારી ચાલુ છે',
    initials: 'પી. કે.',
    surname: 'જાડેજા',
    fullName: 'શ્રી પ્રવિણસિંહજી ખીમુભા જાડેજા',
    soon: ['વેબસાઇટ', 'ટૂંક સમયમાં.'],
    body:
      'ગુજરાત પોલીસમાં ત્રણ દાયકાથી વધુ સેવાની વાતો જૂની ફાઇલો, અખબારી કટિંગ અને પ્રમાણપત્રોમાંથી એકઠી કરવામાં આવી રહી છે. ટૂંક સમયમાં તે અહીં પ્રકાશિત થશે.',
    indexTitle: 'આ ફાઇલમાં શું હશે',
    index: [
      ['સેવા કારકિર્દી', 'સંકલન ચાલુ'],
      ['અખબારી અહેવાલો', 'સ્કેન ચાલુ'],
      ['સન્માન અને પ્રમાણપત્રો', 'ચકાસણી ચાલુ'],
      ['સંપર્ક', 'ટૂંક સમયમાં'],
    ],
    facts: [
      ['૩૫+', 'વર્ષ ગુજરાત પોલીસમાં'],
      ['૧૦૪', 'ઇનામો અને પ્રશંસાપત્રો'],
      ['૨૦૦૮', 'રાષ્ટ્રપતિ પોલીસ ચંદ્રક'],
    ],
    place: 'ભચાઉ, કચ્છ · ગુજરાત',
    rights: '© ૨૦૨૬ પી. કે. જાડેજા',
    switchTo: 'Read in English',
  },
}

function readSavedLang() {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (fromUrl === 'gu' || fromUrl === 'en') return fromUrl
  try {
    return localStorage.getItem('pkj-lang') === 'gu' ? 'gu' : 'en'
  } catch {
    return 'en'
  }
}

function Stamp() {
  return (
    <svg className="stamp" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path
          id="stamp-ring"
          d="M100,100 m-70,0 a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0"
        />
        <filter id="stamp-ink">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" />
        </filter>
      </defs>
      <g filter="url(#stamp-ink)">
        <circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <text className="stamp-ring-text">
          <textPath href="#stamp-ring" textLength="436" lengthAdjust="spacing">
            IN PREPARATION ✦ COMING SOON ✦
          </textPath>
        </text>
        <text className="stamp-mark" x="100" y="106" textAnchor="middle">
          P.K.J.
        </text>
        <text className="stamp-sub" x="100" y="126" textAnchor="middle">
          GUJARAT
        </text>
      </g>
    </svg>
  )
}

function App() {
  const [lang, setLang] = useState(readSavedLang)
  const t = copy[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.title
    try {
      localStorage.setItem('pkj-lang', lang)
    } catch {
      /* storage unavailable — ignore */
    }
  }, [lang, t.title])

  return (
    <div className="sheet">
      <div className="frame">
        <header className="topbar">
          <span className="file-no">{t.file}</span>
          <span className="status">
            {t.status}: <strong>{t.statusValue}</strong>
            <span className="caret" aria-hidden="true" />
          </span>
          <button
            type="button"
            className="lang-switch"
            onClick={() => setLang(lang === 'en' ? 'gu' : 'en')}
            lang={lang === 'en' ? 'gu' : 'en'}
          >
            {t.switchTo}
          </button>
        </header>

        <main className="content">
          <section className="lead">
            <div className="name-block">
              <h1 className="name rise" style={{ '--d': 1 }}>
                <span className="initials">{t.initials}</span>{' '}
                <span className="surname">{t.surname}</span>
              </h1>
              <p className="full-name rise" style={{ '--d': 2 }}>{t.fullName}</p>
              <Stamp />
            </div>
            <p className="soon rise" style={{ '--d': 3 }}>
              <span className="soon-lead">{t.soon[0]}</span>
              <em className="soon-mark">{t.soon[1]}</em>
            </p>
            <p className="body-copy rise" style={{ '--d': 4 }}>{t.body}</p>
          </section>

          <aside className="contents">
            <div>
              <h2 className="contents-title">{t.indexTitle}</h2>
              <ol className="index">
                {t.index.map(([item, state], i) => (
                  <li key={item} className="rise" style={{ '--d': 3 + i * 0.5 }}>
                    <span className="index-no">{String(i + 1).padStart(2, '0')}</span>
                    <span className="index-item">{item}</span>
                    <span className="leader" aria-hidden="true" />
                    <span className="index-state">{state}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </main>

        <dl className="ledger">
          {t.facts.map(([figure, label]) => (
            <div key={label} className="ledger-cell">
              <dt>{label}</dt>
              <dd>{figure}</dd>
            </div>
          ))}
        </dl>

        <footer className="foot">
          <span>{t.rights}</span>
          <span>{t.place}</span>
        </footer>
      </div>
    </div>
  )
}

export default App
