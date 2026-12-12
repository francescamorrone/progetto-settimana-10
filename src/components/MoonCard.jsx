import { Badge, Card } from 'react-bootstrap'
import {
    WiMoonFirstQuarter, WiMoonFull, WiMoonNew, WiMoonThirdQuarter,
    WiMoonWaningCrescent3, WiMoonWaningGibbous3, WiMoonWaxingCrescent3, WiMoonWaxingGibbous3,
} from 'react-icons/wi'
import { moonAdvice, moonPhase, phaseIndex, phaseName } from '../utils/moon'


const ICONE = [
    WiMoonNew, WiMoonWaxingCrescent3, WiMoonFirstQuarter, WiMoonWaxingGibbous3,
    WiMoonFull, WiMoonWaningGibbous3, WiMoonThirdQuarter, WiMoonWaningCrescent3,
]

const MoonCard = ({ dt }) => {
    const { frazione, illuminazione, eta } = moonPhase(dt * 1000)
    const Icon = ICONE[phaseIndex(frazione)]
    const { livello, testo } = moonAdvice(illuminazione)

    return (
        <Card className="panel mt-4">
            <Card.Body className="d-flex align-items-center gap-3 flex-wrap">
                <Icon size={88} className="moon-icon" aria-hidden="true" />
                <div className="flex-grow-1">
                    <h3 className="mb-1">{phaseName(frazione)}</h3>
                    <div className="small text-muted-theme">Illuminata al {illuminazione}% - {Math.floor(eta)} giorni dall'ultima luna nuova</div>
                    <div className="mt-2">
                        <Badge bg="none" className="badge-score me-2">{livello}</Badge>
                        {testo}
                    </div>
                </div>
            </Card.Body>
        </Card>
    )
}

export default MoonCard