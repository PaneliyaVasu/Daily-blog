require("dotenv").config();

const express = require('express');
const path = require('path');
const userRoute = require("./routes/user");
const blogRoute = require("./routes/blog");
const mongoose = require("mongoose");
const blog = require("./model/blog");
const cookieParser = require("cookie-parser");
const { checkForAuthenticationCookie } = require("./middleware/authentication");

const app = express()
const port = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB connection error:", err));


app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public")));

app.get('/', async (req, res) => {
    const allblogs = await blog.find({}).sort("createdAt");
    res.render('homepage', {
        user: req.user,
        blogs: allblogs,

    });
});

app.use("/user", userRoute);
app.use("/blog", blogRoute);


app.listen(port, () => console.log(
    `Example app listening on port ${port}!`
));