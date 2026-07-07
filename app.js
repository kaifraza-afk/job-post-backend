const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const authRoutes = require("./routes/auth")
const jobRoutes = require("./routes/jobs")
const applyRoutes = require("./routes/apply")

const app = express()
app.use(express.json())
app.use(cors())

const PORT = 5000
const MONGO_URL = "mongodb://localhost:27017/jobboard"
app.use("/api/auth", authRoutes)
app.use("/api/apply", applyRoutes)
app.use(cors({
    origin: "http://localhost:5173",  // frontend ka URL
    credentials: true
}))

app.use("/api/jobs", jobRoutes)
mongoose.connect(MONGO_URL)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err))

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})