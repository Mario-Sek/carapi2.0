const apiRequest = require("./_config");

export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    const { trim_id } = req.query;
    if (!trim_id) return res.status(400).json({ error: "trim_id required" });

    try {
        const response = await apiRequest({ method: "GET", url: `/bodies/v2?trim_id=${trim_id}` });
        res.status(200).json(response.data.data);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch body info" });
    }
}
