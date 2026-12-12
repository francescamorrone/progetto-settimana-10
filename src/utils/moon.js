const MESE_SINODICO = 29.530588853 // giorni tra due lune nuove
const LUNA_NUOVA_RIF = Date.UTC(2000, 0, 6, 18, 14) // una luna nuova nota (ms)
const GIORNO = 86400000

// ms = istante in millisecondi. Restituisce età, frazione del ciclo e illuminazione.
export const moonPhase = (ms) => {
    const giorni = (ms - LUNA_NUOVA_RIF) / GIORNO
    const frazione = (((giorni / MESE_SINODICO) % 1) + 1) % 1 // 0 = nuova, 0.5 = piena
    const illuminazione = Math.round(((1 - Math.cos(2 * Math.PI * frazione)) / 2) * 100)
    return { frazione, illuminazione, eta: frazione * MESE_SINODICO }
}

// 8 fasi: ognuna copre 1/8 del ciclo, centrata sui punti notevoli (nuova, primo quarto, piena…)
const FASI = [
    'Luna nuova', 'Luna crescente', 'Primo quarto', 'Gibbosa crescente',
    'Luna piena', 'Gibbosa calante', 'Ultimo quarto', 'Luna calante',
]
export const phaseIndex = (frazione) => Math.floor(frazione * 8 + 0.5) % 8
export const phaseName = (frazione) => FASI[phaseIndex(frazione)]

// Quanto la luna disturba l'osservazione di stelle e oggetti deboli
export const moonAdvice = (illuminazione) => {
    if (illuminazione <= 15) return { livello: 'Ottimo', testo: 'Cielo molto buio: ideale per Via Lattea, nebulose e galassie.' }
    if (illuminazione <= 40) return { livello: 'Buono', testo: 'Poca luce lunare: si osservano bene anche gli oggetti deboli.' }
    if (illuminazione <= 70) return { livello: 'Discreto', testo: 'La luna schiarisce il cielo: meglio puntare su pianeti e stelle luminose.' }
    return { livello: 'Poco adatto', testo: 'Luna molto luminosa: sconsigliato per oggetti deboli, ma ottima da osservare al telescopio.' }
}