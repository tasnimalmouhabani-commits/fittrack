import { Kart, Yazi } from './UI';
import { COLORS } from '../constants/theme';

export default function RotaHaritasi({ route = [] }) {
    return (
        <Kart style={{ backgroundColor: COLORS.blue }}>
            <Yazi bold>GPS rotasi</Yazi>
            <Yazi>
                Harita mobil uygulamada goruntulenebilir.
            </Yazi>
            <Yazi>Konum noktasi: {route.length}</Yazi>
        </Kart>
    );
}
