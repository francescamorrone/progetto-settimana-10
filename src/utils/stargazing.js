const PESI = { nuvole: 0.5, visibilita: 0.2, umidita: 0.15, vento: 0.15 }

export const stargazingScore = ({ clouds, visibility, main, wind }) => {
    const penalita =
        PESI.nuvole * (clouds.all / 100) +
        PESI.visibilita * (1 - Math.min(visibility ?? 10000, 10000) / 10000) +
        PESI.umidita * (main.humidity / 100) +
        PESI.vento * (Math.min(wind.speed, 15) / 15)
    return Math.round(100 * (1 - penalita))
}

//score per badge
export const scoreLabel = (s) =>
    s >= 75 ? 'Ottimo' : s >= 55 ? 'Buono' : s >= 35 ? 'Discreto' : 'Scarso'
