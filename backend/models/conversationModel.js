import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema({
    //partcipants matlab kin do user ke bich conversation ho rahi hai
    partcipants:[ 
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ],
    //message user ke bich kiya conversation hui
    messages:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Message"
    }]
},{timestamps:true})

const Conversation = mongoose.model("Conversation",conversationSchema)
export default Conversation