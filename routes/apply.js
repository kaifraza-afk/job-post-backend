const express = require("express")
const router = express.Router()
const Application = require("../models/Application")
const auth = require("../middlewares/auth")

// POST - job apply karo (protected)
router.post("/", auth, async function(req, res){
    const { jobId } = req.body

    const userId = req.user.userId   // middleware se aaya

    const application = new Application({
        jobId,
        userId
    })

    await application.save()

    res.json({ message: "Applied successfully" })
})

// GET - meri applications
router.get("/my", auth, async function(req, res){
    const applications = await Application.find({
        userId: req.user.userId
    })

    res.json(applications)
})

module.exports = router