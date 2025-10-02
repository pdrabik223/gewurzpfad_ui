import './Spice.css'
import { v4 as uuidv4 } from 'uuid';
import { TbTriangleInvertedFilled } from "react-icons/tb";
import { FaDiamond } from "react-icons/fa6";
import { TbPentagonFilled } from "react-icons/tb";
import { TbHexagonFilled } from "react-icons/tb";
export const Spices = Object.freeze({
    YELLOW: { name: "yellow", value: 1 },
    RED: { name: "red", value: 2 },
    GREEN: { name: "green", value: 3 },
    BROWN: { name: "brown", value: 4 },
    NONE: { name: "none", value: 0 }
});

export function SpiceIcon({ type, spice_size }) {
    let component = <div />;

    switch (type) {
        case Spices.YELLOW:
            component = <TbTriangleInvertedFilled className="yellow_spice spice_base" />
            break;
        case Spices.RED:
            component = <FaDiamond className="red_spice spice_base" />
            break;
        case Spices.GREEN:
            component = <TbPentagonFilled className="green_spice spice_base" />
            break;
        case Spices.BROWN:
            component = <TbHexagonFilled className="brown_spice spice_base" />
            break;

    }


    return <div className='spice_background'
        key={uuidv4()}
        style={{ height: spice_size, width: spice_size }}
    >
        {component}
    </div>
}