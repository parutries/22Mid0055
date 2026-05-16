require("dotenv").config();

const axios = require("axios");

const {
    STACKS,
    LEVELS,
    PACKAGES
} = require("./constants");

const LOG_API_URL =
    "http://20.244.56.144/evaluation-service/logs";

async function Log(stack, level, packageName, message) {

    try {

        if (!STACKS.includes(stack)) {
            throw new Error(`Invalid stack: ${stack}`);
        }

        if (!LEVELS.includes(level)) {
            throw new Error(`Invalid level: ${level}`);
        }

        const validPackages = [
            ...PACKAGES.common,
            ...(PACKAGES[stack] || [])
        ];

        if (!validPackages.includes(packageName)) {
            throw new Error(
                `Invalid package '${packageName}'`
            );
        }


        const payload = {
            stack,
            level,
            package: packageName,
            message
        };


        const response = await axios.post(
            LOG_API_URL,
            payload,
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("Log Created:", response.data);

        return response.data;

    } catch (error) {

        console.error(
            "Logger Error:",
            error.response?.data || error.message
        );

        return null;
    }
}

module.exports = Log;