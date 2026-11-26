import { Router } from 'express'
import { scoreIncrement, getLeaders, getRank } from '../controllers/leaderboard.js'

const router = Router()

router.route("/leaderboard/score").post(scoreIncrement)
router.route("/leaderboard").get(getLeaders)
router.route("/leaderboard/:userid/rank").get(getRank)

export default router
