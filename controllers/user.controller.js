const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.createUser = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const user = await User.create(
      {
        ...req.body,
        password: hashedPassword
      }
    );
    const newUser = user.toObject();
    delete newUser.password;
    return res.status(201).json ({
      type: "success",
      data: newUser,
    })
  } catch (error) {
    res .status(500).json({
      type: "error",
      message: error.message,
    });
  }
}

exports.getUser = async (req, res) => {
  try {
    const userId = req.user.userId;
    console.log(userId);
    
    const user = await User.findOne({ _id: userId}).select("-password");
    return res.status(200).json({ type: "success", data: user });
  } catch (error) {
    return res.status(500).json({ type: "fail", message: error.message});
  }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({
      email: email,
    })

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        type: 'fail',
        message: 'Invalid email or password',
      })
    }
      const token = jwt.sign(
        { userId: user._id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }  
      );

      res.json({token, userId: user._id});
  } catch (error) {
    res.status(500).json({
      type: "fail",
      message: error.message,
    })
  }
}