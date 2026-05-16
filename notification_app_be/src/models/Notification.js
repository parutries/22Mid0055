const notificationSchema = new mongoose.Schema({

    userId: {
        type: String,
        required: true
    },

    title: {
        type: String,
        required: true
    },

    message: {
        type: String,
        required: true
    },

    type: {
        type: String,
        enum: [
            "placement",
            "result",
            "event",
            "announcement"
        ],
        required: true
    },

    isRead: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

notificationSchema.index({
    userId: 1
});

notificationSchema.index({
    createdAt: -1
});

module.exports = mongoose.model(
    "Notification",
    notificationSchema
);