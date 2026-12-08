import mongoose from "mongoose";

const NewsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: false,
    },
    category: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        required: true,
        unique: true
    }
}, {
    timestamps: true
})

if (mongoose.models.News) {
    delete mongoose.models.News;
}

const News = mongoose.model("News", NewsSchema)

export default News;