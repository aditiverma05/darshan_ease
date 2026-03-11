const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs"); // Ensure this matches User model dependencies

// Load env vars
dotenv.config({ path: "./.env" });
const connectDB = require("./config/db");
const User = require("./models/User");
const Temple = require("./models/Temple");
const DarshanSlot = require("./models/DarshanSlot");
const Booking = require("./models/Booking");

const NEW_TEMPLES = [
    {
        templeName: "Iskcon Temple",
        location: "Bengaluru, Karnataka",
        darshanStartTime: "04:15",
        darshanEndTime: "20:30",
        imageUrl: "/images/iskon_temple.png"
    },
    {
        templeName: "Badrinath Temple",
        location: "Badrinath, Uttarakhand",
        darshanStartTime: "04:30",
        darshanEndTime: "21:00",
        imageUrl: "/images/badrinath_temple.png"
    },
    {
        templeName: "Somnath Temple",
        location: "Prabhas Patan, Gujarat",
        darshanStartTime: "06:00",
        darshanEndTime: "21:30",
        imageUrl: "/images/somnath_temple.png"
    },
    {
        templeName: "Shree Jagannath Temple",
        location: "Puri, Odisha",
        darshanStartTime: "05:00",
        darshanEndTime: "22:00",
        imageUrl: "/images/jagannath_temple.png"
    }
];

const runSeed = async () => {
    try {
        await connectDB();
        console.log("Connected to DB, starting seed of 4 new temples...");

        // Find existing organizers or create new ones
        const hashedPassword = await bcrypt.hash("password123", 10);
        const orgs = [];

        // Create 4 more organizers for these temples
        for (let i = 4; i <= 7; i++) {
            const orgEmail = `org${i}@test.com`;
            let org = await User.findOne({ email: orgEmail });

            if (!org) {
                org = await User.create({
                    name: `Organizer ${i}`,
                    email: orgEmail,
                    password: hashedPassword,
                    role: "ORGANIZER"
                });
                console.log(`Created Organizer: ${org.name}`);
            } else {
                console.log(`Found existing Organizer: ${org.name}`);
            }
            orgs.push(org);
        }

        // Create the 4 new temples and assign to new organizers
        for (let i = 0; i < NEW_TEMPLES.length; i++) {
            const templeData = NEW_TEMPLES[i];

            // Check if temple already exists
            const existingTemple = await Temple.findOne({ templeName: templeData.templeName });
            if (existingTemple) {
                console.log(`Temple already exists: ${existingTemple.templeName}`);
                continue;
            }

            // Assign each temple to a different organizer
            templeData.organizer = orgs[i]._id;

            const newTemple = await Temple.create(templeData);
            console.log(`Created Temple: ${newTemple.templeName}`);
        }

        console.log("\n✅ Database Seeding Complete!");
        console.log("You now have 4 additional Organizers, each assigned to a new temple.");
        console.log("Login Credentials for testing new temples:");
        console.log("  Email: org4@test.com / org5@test.com / org6@test.com / org7@test.com");
        console.log("  Password: password123");

    } catch (error) {
        console.error("Seeding Error:", error);
    } finally {
        process.exit(0);
    }
};

runSeed();
