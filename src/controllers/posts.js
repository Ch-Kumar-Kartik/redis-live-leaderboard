import redis from "../redis.js";

const viewIncrement = async (req, res) => {
    const key = `post:${req.params.id}:views`
    try {
        const view = await redis.incr(key)
        res.json({ message: "view incremented", id: req.params.id, view })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "failed to increment view" })
    }
}

export { viewIncrement }
