export function parseScene(text) {
    const entities = [];

    // ví dụ đơn giản: "A đứng bên trái B"
    const regex = /(\w+)\s+(đứng|ở)\s+(bên trái|bên phải|trước|sau)\s+(\w+)/g;

    let match;
    while ((match = regex.exec(text)) !== null) {
        entities.push({
            subject: match[1],
            relation: match[3],
            target: match[4]
        });
    }

    return buildLayout(entities);
}

function buildLayout(entities) {
    const positions = {};

    entities.forEach(e => {
        if (!positions[e.subject]) positions[e.subject] = { x: 250, y: 250 };
        if (!positions[e.target]) positions[e.target] = { x: 250, y: 250 };

        switch (e.relation) {
            case "bên trái":
                positions[e.subject].x = positions[e.target].x - 50;
                break;
            case "bên phải":
                positions[e.subject].x = positions[e.target].x + 50;
                break;
            case "trước":
                positions[e.subject].y = positions[e.target].y - 50;
                break;
            case "sau":
                positions[e.subject].y = positions[e.target].y + 50;
                break;
        }
    });

    return positions;
}