const mongoose = require("mongoose")

const eventSeatSchema = mongoose.Schema({
    
        eventId: {
            type: String,
            required: true
        },
        status: {
            type: Number,
            required: true
        },

    },{timestamp}
)
const seats = mongoose.model("seat", eventSeatSchema)