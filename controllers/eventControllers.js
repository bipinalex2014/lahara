const db = require("../config/db.js")
const event = require("../models/eventSchema")
exports.getEvent = async (req, res, next)=>{
    try{
        const eventId = req.params.id
        const event = await event.findById(eventId)
        const seats =  await eventSeats.findOne({eventId:event.id})
        const eventDetails = {
            ...event, ...seats
        }
        // const event = await db.execute("SELECT id, count, status FROM EVENT WHERE id=?", [eventId])
        res.status(200).json({success: true, data: eventDetails})
    }
    catch(error){
        next(error);
        
    }
}

exports.holdSeat = async (req, res, next)=>{
    try{
        let seats = req.body.seatArray
        for(let i=0;i<seats.length;i++){
            let eventSeats = await eventSeats.create({eventId:seats[i].eventId, status: "hold"})
        }
        // const event = await db.execute("SELECT id, count, status FROM EVENT WHERE id=?", [eventId])
        res.status(200).json({success: true, message: "seats successfully hold for 2 minutes"})
    }
    catch(error){
        next(error);
        
    }
}

exports.getExpiredHoldedSeats = async (req, res, next)=>{
    try{
        let id = req.params.seatId
        const seats = await eventSeats.findById(id)
        let seatData = {id:seats.id, seatStatus: seats.status, created_at: seats.created_at, hold_time: seats.hold_time}
        res.status(200).json({success: true, data: seatData})
    }
    catch(error){
        next(error);
        
    }
}

exports.confirmBooking = async (req, res, next)=>{
    try{
        let id = req.params.eventId
        const event = await event.findById(id)
        const seats =  await eventSeats.findOne({eventId:event.id})
        const currentTime = new Date()
        const holdTime = new Date(seats.created_at).add(seats.hold_time)
        if(currentTime<holdTime){
            res.json({success: false, message:"teime expired for the seat booking"})
        }
        const order =  await Booking.create({eventId:event.id, seatId: seats.id, status: "Booked"})
        res.status(200).json({success: true, message: "seats for the event successfully booked", data: order})
    }
    catch(error){
        next(error);
        
    }
}

