import express from 'express'
import {signupcontroller} from '../controllers/signup.controller.js'
const router = express.Router()


router.post('/signup',signupcontroller)

export default router;