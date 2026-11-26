import { Router } from 'express'
import { viewIncrement } from '../controllers/posts.js'

const router = Router()

router.route("/post/:id/view").post(viewIncrement)

export default router
