// Message model
import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
    user:
        { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'User', 
            required: true
        },
    eventId: 
        { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Event', 
            required: true
        },
    content: 
        { 
            type: String, 
            required: true
        },
    timestamp: 
        { 
            type: Date, 
            default: Date.now
        }
});

export default mongoose.model('Message', messageSchema);

