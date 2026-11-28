const mongoose = require("mongoose");
const initdata = require("./data.js");
const Listing = require("../models/listing.js");
const { init } = require("../models/review.js");
const MONGO_URL = 'mongodb://127.0.0.1:27017/wanderlust';

main().then(() => {
    console.log("connected to DB");
})
    .catch((e) => {
        console.log(e);
    });
async function main() {
    mongoose.connect(MONGO_URL)
}

const initDB = async () => {
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj) => ({ ...obj, owner: '6ae43a544d9ae849b42718e1' }));
    await Listing.insertMany(initdata.data);
}
initDB();