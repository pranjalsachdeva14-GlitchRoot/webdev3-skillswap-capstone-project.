const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Skill = require('../models/Skill');

// Create a skill
router.post('/', auth, async (req, res) => {
  try {
    const { name, category, description, experienceLevel, learningObjectives } = req.body;

    if (!name || !category) {
      return res.status(400).json({ message: 'Skill name and category are required.' });
    }

    const skill = await Skill.create({
      name,
      category,
      description: description || '',
      experienceLevel: experienceLevel || 'Beginner',
      learningObjectives: learningObjectives || [],
      createdBy: req.user._id,
    });

    return res.status(201).json({ message: 'Skill created.', skill });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// Get all skills with search/filter
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const filter = {};

    if (req.query.search) {
      filter.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } },
        { category: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    if (req.query.category) {
      filter.category = req.query.category;
    }

    if (req.query.experienceLevel) {
      filter.experienceLevel = req.query.experienceLevel;
    }

    const skills = await Skill.find(filter)
      .populate('createdBy', 'fullName email')
      .sort({ name: 1 })
      .skip(skip)
      .limit(limit);

    const total = await Skill.countDocuments(filter);

    // Get unique categories
    const categories = await Skill.distinct('category');

    return res.status(200).json({
      skills,
      categories,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// Get a single skill
router.get('/:id', async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id).populate('createdBy', 'fullName email');
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found.' });
    }
    return res.status(200).json({ skill });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// Update a skill
router.put('/:id', auth, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found.' });
    }

    if (skill.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'You can only update your own skills.' });
    }

    const allowedUpdates = ['name', 'category', 'description', 'experienceLevel', 'learningObjectives'];
    const updates = {};
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const updated = await Skill.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).populate('createdBy', 'fullName email');

    return res.status(200).json({ message: 'Skill updated.', skill: updated });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

// Delete a skill
router.delete('/:id', auth, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found.' });
    }

    if (skill.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'You can only delete your own skills.' });
    }

    await Skill.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: 'Skill deleted.' });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
});

module.exports = router;
