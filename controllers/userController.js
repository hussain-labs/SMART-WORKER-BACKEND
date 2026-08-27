const User = require('../models/User');

// @desc    Get all workers
// @route   GET /api/users/workers
// @access  Private
const getWorkers = async (req, res) => {
  try {
    const { search } = req.query;
    
    let query = { role: 'worker' };
    
    // Add search filter if provided
    if (search) {
      query = {
        ...query,
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { skills: { $regex: search, $options: 'i' } },
          { title: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const workers = await User.find(query).select('-password');
    res.status(200).json(workers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      // Update only permitted fields
      user.name = req.body.name || user.name;
      user.title = req.body.title !== undefined ? req.body.title : user.title;
      user.bio = req.body.bio !== undefined ? req.body.bio : user.bio;
      user.location = req.body.location !== undefined ? req.body.location : user.location;
      user.rate = req.body.rate !== undefined ? req.body.rate : user.rate;
      user.skills = req.body.skills !== undefined ? req.body.skills : user.skills;
      user.isAvailable = req.body.isAvailable !== undefined ? req.body.isAvailable : user.isAvailable;
      user.industry = req.body.industry !== undefined ? req.body.industry : user.industry;
      user.avatarBase64 = req.body.avatarBase64 !== undefined ? req.body.avatarBase64 : user.avatarBase64;

      const updatedUser = await user.save();
      
      // Don't send password back
      updatedUser.password = undefined;

      res.status(200).json(updatedUser);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getWorkers,
  updateProfile,
};
