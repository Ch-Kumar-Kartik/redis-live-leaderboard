import redis from "../redis.js";

const scoreIncrement = async (req, res) => {
    const { userId, points } = req.body ?? {}

    if (typeof userId !== 'string' || userId.trim() === '') {
        return res.status(400).json({ error: "userId is required and must be a non-empty string" })
    }
    if (typeof points !== 'number' || !Number.isFinite(points)) {
        return res.status(400).json({ error: "points is required and must be a number" })
    }

    try {
        const score = await redis.zincrby('leaderboard', points, userId)
        res.json({ message: "score updated successfully", userId, score: Number(score) })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "failed to update score" })
    }
}

const getLeaders = async (req, res) => {
    try {
        const raw = await redis.zrevrange('leaderboard', 0, 9, 'WITHSCORES')

        const leaders = []
        for (let i = 0; i < raw.length; i += 2) {
            leaders.push({
                rank: i / 2 + 1,
                userId: raw[i],
                score: Number(raw[i + 1])
            })
        }

        res.json({ leaders })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "failed to fetch leaderboard" })
    }
}

const getRank = async (req, res) => {
    const userId = req.params.userid

    try {
        const position = await redis.zrevrank('leaderboard', userId)

        if (position === null) {
            return res.status(404).json({ error: "user not found on the leaderboard" })
        }

        res.json({ message: "rank has been obtained", userId, rank: position + 1 })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: "failed to fetch rank" })
    }
}

export { scoreIncrement }
export { getLeaders }
export { getRank }