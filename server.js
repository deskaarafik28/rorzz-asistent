import express from "express"
import axios from "axios"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000
const API_KEY = process.env.API_KEY

app.use(cors())
app.use(express.json())
app.use(express.static("public"))

app.post("/api/download", async (req, res) => {
    try {
        const { url, apikey } = req.body

        if (!apikey || apikey !== API_KEY) {
            return res.json({ status: false, message: "API KEY tidak valid" })
        }

        if (!url) {
            return res.json({ status: false, message: "URL kosong" })
        }

        const apiURL = `https://api.tiklydown.me/api/download?url=${encodeURIComponent(url)}&apikey=${API_KEY}`

        const response = await axios.get(apiURL)

        res.json({
            status: true,
            data: response.data
        })

    } catch (err) {
        res.json({ status: false, message: "Gagal mengambil data" })
    }
})

app.listen(PORT, () => {
    console.log("RORZZ ASISTENT berjalan di port " + PORT)
})
