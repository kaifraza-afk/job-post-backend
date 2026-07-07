const express = require("express")
const router = express.Router()
const Job = require("../models/Job")
const auth = require("../middlewares/auth")

// GET - saari jobs
router.get("/", async function(req, res){
    const jobs = await Job.find()
    res.json(jobs)
})

// POST - naya job (protected)
router.post("/", auth, async function(req, res){
    const {title, company, location, description, salary} = req.body
    const job = new Job({title, company, location, description, salary})
    await job.save()
    res.json(job)
})

// GET - ek job detail
router.get("/:id", async function(req, res){
    const job = await Job.findById(req.params.id)
    res.json(job)
})

module.exports = router