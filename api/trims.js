const apiRequest = require("./_config");

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    const { submodel_id } = req.query;
    if (!submodel_id) return res.status(400).json({ error: "submodel_id required" });

    try {
        const response = await apiRequest({
            method: "GET",
            url: `/trims/v2?submodel_id=${submodel_id}`
        });
        res.status(200).json(response.data.data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch trims" });
    }
}
