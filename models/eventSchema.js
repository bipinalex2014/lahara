const mongoose = require("mongoose")

const eventSchema = mongoose.Schema({
    
        eventId: {
            type: Number,
            required: true
        },
        count: {
            type: Number,
            required: true
        },

    },{timestamp}
)

const event = mongoose.model("event", eventSchema)