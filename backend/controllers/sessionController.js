const Session = require('../models/Session');

exports.createSession = async (req, res) => {
  try {
    const { learnerId, teacherId, skill, date, startTime, duration, mode, meetingLink, location, notes } = req.body;

    if (!skill || !date || !startTime || !duration) {
      return res.status(400).json({ message: 'Skill, date, start time, and duration are required.' });
    }

    const teacher = teacherId || req.user._id;
    const learner = learnerId || req.user._id;

    if (teacher.toString() === learner.toString()) {
      return res.status(400).json({ message: 'Teacher and learner must be different users.' });
    }

    const session = await Session.create({
      teacher,
      learner,
      skill,
      date,
      startTime,
      duration,
      mode: mode || 'Online',
      meetingLink: meetingLink || '',
      location: location || '',
      notes: notes || '',
    });

    const populated = await Session.findById(session._id)
      .populate('teacher', 'fullName email profileImage')
      .populate('learner', 'fullName email profileImage');

    return res.status(201).json({ message: 'Session created.', session: populated });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.getSessions = async (req, res) => {
  try {
    const filter = {
      $or: [{ teacher: req.user._id }, { learner: req.user._id }],
    };

    if (req.query.status) {
      filter.status = req.query.status;
    }

    const sessions = await Session.find(filter)
      .populate('teacher', 'fullName email profileImage')
      .populate('learner', 'fullName email profileImage')
      .sort({ date: -1 });

    return res.status(200).json({ sessions });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.updateSession = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: 'Session not found.' });
    }

    const userId = req.user._id.toString();
    if (session.teacher.toString() !== userId && session.learner.toString() !== userId) {
      return res.status(403).json({ message: 'Only session participants can update this session.' });
    }

    if (session.status !== 'Scheduled') {
      return res.status(400).json({ message: 'Only scheduled sessions can be updated.' });
    }

    const allowedUpdates = ['date', 'startTime', 'duration', 'mode', 'meetingLink', 'location', 'notes', 'skill'];
    const updates = {};
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const updated = await Session.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true })
      .populate('teacher', 'fullName email profileImage')
      .populate('learner', 'fullName email profileImage');

    return res.status(200).json({ message: 'Session updated.', session: updated });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.cancelSession = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: 'Session not found.' });
    }

    const userId = req.user._id.toString();
    if (session.teacher.toString() !== userId && session.learner.toString() !== userId) {
      return res.status(403).json({ message: 'Only session participants can cancel this session.' });
    }

    if (session.status !== 'Scheduled') {
      return res.status(400).json({ message: 'Only scheduled sessions can be cancelled.' });
    }

    session.status = 'Cancelled';
    await session.save();

    const populated = await Session.findById(session._id)
      .populate('teacher', 'fullName email profileImage')
      .populate('learner', 'fullName email profileImage');

    return res.status(200).json({ message: 'Session cancelled.', session: populated });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};

exports.completeSession = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ message: 'Session not found.' });
    }

    const userId = req.user._id.toString();
    if (session.teacher.toString() !== userId && session.learner.toString() !== userId) {
      return res.status(403).json({ message: 'Only session participants can complete this session.' });
    }

    if (session.status !== 'Scheduled') {
      return res.status(400).json({ message: 'Only scheduled sessions can be completed.' });
    }

    session.status = 'Completed';
    if (req.body.notes) {
      session.notes = req.body.notes;
    }
    await session.save();

    const populated = await Session.findById(session._id)
      .populate('teacher', 'fullName email profileImage')
      .populate('learner', 'fullName email profileImage');

    return res.status(200).json({ message: 'Session completed.', session: populated });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', error: error.message });
  }
};
