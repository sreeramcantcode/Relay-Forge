const express = require("express")
const app = express()
const crypto = require("crypto")


app.get("/health" , (req , res) => {
    res.json({
        status: "ok",
        message: "Server is running"
    })
})



app.use(express.json())

function validateEvent(req, res, next) {

    if (!req.body || !req.body.type || !req.body.data || typeof req.body.data !== "object" ||  typeof req.body.type !== "string" || Array.isArray(req.body.data) || req.body.type.trim() === "") {
        return res.status(400).json({
            status: "error",
            message: "Invalid request body"
        })

    } 
    else {
        next()
}
}
    

 const events = []

app.post("/api/v1/events" , validateEvent , (req, res) => {

    console.log("Received event:", req.body)
    const eventId = crypto.randomUUID()
    const newEvent = {
    id: eventId,
    type: req.body.type,
    data: req.body.data
}
   events.push(newEvent)
   
    
    return res.status(201).json({
        status: "success",
        message: "Valid event received",
        eventId: eventId
    })


    
})


app.get("/api/v1/events" , (req, res) => {

    events.map((event) => {
        console.log("Event ID:", event.id, "Type:", event.type, "Data:", event.data)
    })

    return res.status(200).json({
        status: "success",
        message: "Events retrieved successfully",
        events: events
    })
})

app.get("/api/v1/events/:id" , (req, res) => {
    const event = events.find((e) => e.id === req.params.id)
    if (!event) {
        return res.status(404).json({
            status: "error",
            message: "Event not found"
        })
    }
    return res.status(200).json({
        status: "success",
        message: "Event retrieved successfully",
        event: event
    })
})

app.use((req, res, next) => {
    console.log("Route not found:", req.originalUrl)
    return res.status(404).json({
        
        status: "error",
        message: "Route not found"
    })


})


app.listen(3000, () => {
    console.log("Server is running on port 3000")
})