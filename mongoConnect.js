
const mongoose = require('mongoose');

const connectDb = () => {
    main()
        .then(() => console.log('Connected to MongoDB'))
        .catch(err => console.log(err));
    async function main() {
        await mongoose.connect('mongodb://127.0.0.1:27017/school');
    }
}
module.exports = connectDb