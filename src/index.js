import redis from "./redis.js";
import express from 'express'
import jwt from 'jsonwebtoken'

const app = express()
app.use(express.json())

