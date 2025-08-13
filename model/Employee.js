const mongoose = require('mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/kavin", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log("✅ MongoDB Connected Successfully!");
    console.log("📌 Open MongoDB Compass and connect using: mongodb://127.0.0.1:27017/employeeDB");
})
.catch(err => {
    console.error("❌ MongoDB Connection Error:", err);
});

const EmployeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        unique: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    }
});


EmployeeSchema.post('save', function(doc) {
    console.log(`🆕 New Employee Added: ${doc.name} (${doc.email})`);
});

const EmployeeModel = mongoose.model("employees", EmployeeSchema);

module.exports = EmployeeModel;







