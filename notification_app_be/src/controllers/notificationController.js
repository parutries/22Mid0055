const Notification = require("../models/Notification");


const createNotification = async (req, res) => {

    try {

        const {
            userId,
            title,
            message,
            type
        } = req.body;

        if (!title || !message) {

            return res.status(400).json({
                success: false,
                message: "Title and message are required"
            });
        }

        const notification =
            await Notification.create({
                userId,
                title,
                message,
                type
            });

        req.io.emit(
            "new_notification",
            notification
        );

        res.status(201).json({
            success: true,
            notification
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getNotifications = async (req, res) => {

    try {

        const page =
            Number(req.query.page) || 1;

        const limit =
            Number(req.query.limit) || 10;

        const skip =
            (page - 1) * limit;

        const notifications =
            await Notification
                .find()
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit);

        res.status(200).json({
            success: true,
            page,
            count: notifications.length,
            notifications
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const markAsRead = async (req, res) => {

    try {

        const notification =
            await Notification.findByIdAndUpdate(
                req.params.id,
                {
                    isRead: true
                },
                {
                    new: true
                }
            );

        if (!notification) {

            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            notification
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
const deleteNotification = async (req, res) => {

    try {

        const notification =
            await Notification.findByIdAndDelete(
                req.params.id
            );

        if (!notification) {

            return res.status(404).json({
                success: false,
                message: "Notification not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Notification deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createNotification,
    getNotifications,
    markAsRead,
    deleteNotification
};