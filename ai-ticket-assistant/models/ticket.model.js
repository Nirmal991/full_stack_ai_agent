import mongoose from 'mongoose'

const ticketSchema = new mongoose.Schema({
    title: String, 
    description: String,
    status: {type: String, default: 'TODO'},
    createdBY: {type: mongoose.Schema.Types.ObjectId, ref: "User"},
    assignedTo: {
        type: mongoose.Schema.Types.OnjectId,
        ref: "User",
        default: null
    },
    priority: String, 
    deadline: Date,
    helpfulNotes: String,
    releatedSkills: [String],
    createdAT: {types: Date, default: Date.now }
})

export default mongoose.model("Ticket", ticketSchema);