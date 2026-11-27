const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  gender: {
    type: String,
    required: true
  },
  status: {
    type: String,
   enum: ['active', 'suspended', 'deleted', 'inactive'],
    default: 'inactive'
  },
    password: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  posts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Posts'
  }],
isVerified : {
  type: Boolean,
  default: false
},
otp: {
  type: String
},
  otpExpiresAt: {
  type: Date,
}
}, {
  timestamps: true
});

const userModel = mongoose.model('Users', userSchema);

module.exports = userModel;
