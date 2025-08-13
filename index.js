const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const EmployeeModel = require("./model/Employee");

const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect("mongodb://127.0.0.1:27017/b10", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB Connection Error:", err));


app.post('/register', (req, res) => {
    EmployeeModel.create(req.body)
        .then(employee => res.json(employee))
        .catch(err => res.status(500).json({ error: err.message }));
});


app.post('/login', (req, res) => {
    const { email, password } = req.body;

    EmployeeModel.findOne({ email: email })
        .then(user => {
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            if (user.password === password) {
                return res.json({ message: "success" });
            } else {
                return res.status(401).json({ message: "incorrect password" });
            }
        })
        .catch(err => res.status(500).json({ error: err.message }));
});


app.listen(4000, () => {
    console.log("🚀 Server is running on port 4000");
});
