// Mascotte luna (versione demo) come componente React.
// L'SVG originale usava classi come .cls-1: in un'app React finirebbero nel CSS globale e
// potrebbero scontrarsi con altre classi. Per questo qui gli stili sono attributi inline.
// Per sostituire il disegno in futuro basta cambiare il contenuto di <svg>.

// Colori centralizzati: li cambi qui una volta sola
const INK = '#252326' // contorno e occhi
const GREY = '#77777b' // crateri e guance
const CRATER_FILL = '#e2e2e4'
const SPOT = '#d9d9dc'
const SHINE = '#d7d7da'

// Props: size (larghezza in px), className (per es. "mascotte-float"),
// title (testo per screen reader; se vuoto, la mascotte è puramente decorativa e viene nascosta)
const Mascotte = ({ size = 120, className = '', title = 'Mascotte luna' }) => (
  <svg
    className={`mascotte ${className}`}
    width={size}
    // viewBox ritagliato sul disegno: niente spazio vuoto intorno
    viewBox="76 66 610 600"
    {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
  >
    {/* Corpo della luna */}
    <ellipse cx="381.5" cy="365.5" rx="287.5" ry="281.8" fill="#fffdf8" stroke={INK} strokeWidth="15" strokeLinejoin="round" />

    {/* Riflessi sul bordo */}
    <path d="M172.7,206.6c46.8-61.1,109.2-90.6,176.1-90.6" fill="none" stroke={SHINE} strokeWidth="15" strokeLinecap="round" />
    <path d="M178.7,522.2c46.2,59,120.2,95.7,205.5,102.6" fill="none" stroke={SHINE} strokeWidth="14" strokeLinecap="round" />

    {/* Crateri */}
    <ellipse cx="260.8" cy="175" rx="28.7" ry="17" transform="translate(-45.6 106) rotate(-21.2)" fill={SPOT} />
    <path
      d="M467.6,153.9c14.7-15.5,44.7-11.5,67,8.8,22.3,20.4,28.5,49.4,13.7,64.9-14.7,15.5-44.7,11.5-67-8.8-22.3-20.4-28.5-49.4-13.7-64.9Z"
      fill={CRATER_FILL}
      stroke={GREY}
      strokeWidth="8"
      strokeMiterlimit="4"
    />
    <ellipse cx="567.8" cy="318.2" rx="13.8" ry="21.4" fill={SPOT} />
    <ellipse cx="251.5" cy="524.4" rx="19.2" ry="32.1" transform="translate(-329.9 510.6) rotate(-63)" fill={CRATER_FILL} stroke={GREY} strokeWidth="7" strokeMiterlimit="4" />
    <ellipse cx="472.4" cy="553.7" rx="50.4" ry="28.3" transform="translate(-200.3 275.8) rotate(-27.1)" fill={CRATER_FILL} stroke={GREY} strokeWidth="8" strokeMiterlimit="4" />
    <ellipse cx="567.8" cy="471.1" rx="10.3" ry="10.1" fill={SPOT} />

    {/* Occhi con riflesso bianco */}
    <ellipse cx="251.5" cy="347.9" rx="29.9" ry="34.9" fill={INK} />
    <ellipse cx="496.5" cy="354.2" rx="29.9" ry="34.9" fill={INK} />
    <ellipse cx="260.8" cy="336.7" rx="8.1" ry="7.9" fill="#fff" />
    <ellipse cx="505.7" cy="343" rx="8" ry="7.9" fill="#fff" />

    {/* Bocca */}
    <path d="M343.8,376.1c0,48.5,59.8,48.5,59.8,0" fill="none" stroke={INK} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />

  </svg>
)

export default Mascotte
