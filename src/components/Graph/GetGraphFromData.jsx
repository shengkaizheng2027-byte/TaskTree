export const getGraphFromData = (data) => {
    const nodes = [];
    const edges = [];
    const docKeys = Object.keys(data.current);
    const docIdMap = {};
    const edgeSet = new Set();

    // Create nodes
    docKeys.forEach((key, index) => {
        const doc = data.current[key];
        const id = index + 1;
        doc._id = id;
        docIdMap[key] = id;

        nodes.push({
            id,
            label: doc.name,
            title: doc.text,
            key: key,
            color: doc.finished
                ? { background: "#a3e635", border: "#4d7c0f" } // green for finished
                : { background: "#f87171", border: "#991b1b" }, // red for unfinished
        });

    });

    // Create edges
    docKeys.forEach((key) => {
        const doc = data.current[key];
        const fromId = doc._id;

        doc.connections.forEach((connectedDoc) => {
            const toId = connectedDoc._id;
            const edgeKey = `${fromId}-${toId}`;
            if (!edgeSet.has(edgeKey)) {
                edges.push({ from: fromId, to: toId });
                edgeSet.add(edgeKey);
            }
        });
    });

    return { nodes, edges };
};
