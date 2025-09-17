import mongoose  from "mongoose";

const commentSchema = new mongoose.Schema({
    body: {type: String, required: true},
    author: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    post: {type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true},
    parent: {type: mongoose.Schema.Types.ObjectId, ref: "comment", required: true},

},{
    timestamps: true
});

const Comment = mongoose.model("Comment", commentSchema);
export default Comment;