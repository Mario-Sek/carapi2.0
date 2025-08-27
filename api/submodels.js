const apiRequest = require("./_config");

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    const { make_id, model } = req.query;
    if (!make_id || !model) return res.status(400).json({ error: "make_id and model required" });

    try {
        const response = await apiRequest({
            method: "GET",
            url: `/submodels/v2?make_id=${make_id}&model=${encodeURIComponent(model)}`
        });
        res.status(200).json(response.data.data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch submodels" });
    }
}
