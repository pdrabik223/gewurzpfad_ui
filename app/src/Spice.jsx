
export const Spices = Object.freeze({
    YELLOW: { name: "yellow", value: 1 },
    RED: { name: "red", value: 2 },
    GREEN: { name: "green", value: 3 },
    BROWN: { name: "brown", value: 4 },
    NONE: { name: "none", value: 0 }
});

export function SpiceIcon({ type, size }) {
    switch (type) {
        case Spices.YELLOW:
            return <div style={{ height: size, width: size, "backgroundColor": "rgba(250, 244, 55, 1)" }}></div>

        case Spices.RED:
            return <div style={{ height: size, width: size, "backgroundColor": "rgba(255, 64, 64, 1)" }}></div>

        case Spices.GREEN:
            return <div style={{ height: size, width: size, "backgroundColor": "rgba(102, 248, 80, 1)" }}></div>

        case Spices.BROWN:
            return <div style={{ height: size, width: size, "backgroundColor": "rgba(234, 139, 80, 1)" }}></div>

        case Spices.NONE:
            return <div style={{ borderRadius: size / 2, height: size, width: size, "backgroundColor": "rgba(115, 115, 115, 1)" }}></div>


    }
}