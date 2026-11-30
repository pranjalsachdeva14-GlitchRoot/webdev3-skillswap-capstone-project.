const User = require('../models/User');

exports.getMatches = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);
    if (!currentUser) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (currentUser.learnSkills.length === 0 && currentUser.teachSkills.length === 0) {
      return res.status(200).json({
        message: 'Add skills you want to teach and learn to find matches.',
        matches: [],
      });
    }

    // Find users who can teach what the current user wants to learn
    // AND who want to learn what the current user can teach
    const potentialMatches = await User.find({
      _id: { $ne: currentUser._id },
      isActive: true,
    });

    const matches = [];

    for (const user of potentialMatches) {
      // Skills the other user can teach that current user wants to learn
      const theyCanTeachYou = user.teachSkills.filter((skill) =>
        currentUser.learnSkills.some(
          (learnSkill) => learnSkill.toLowerCase() === skill.toLowerCase()
        )
      );

      // Skills the current user can teach that the other user wants to learn
      const youCanTeachThem = currentUser.teachSkills.filter((skill) =>
        user.learnSkills.some(
          (learnSkill) => learnSkill.toLowerCase() === skill.toLowerCase()
        )
      );

      // Both directions must have at least one overlap for a valid match
      if (theyCanTeachYou.length > 0 && youCanTeachThem.length > 0) {
        const totalPossibleOverlaps =
          currentUser.learnSkills.length + currentUser.teachSkills.length;
        const actualOverlaps = theyCanTeachYou.length + youCanTeachThem.length;
        const matchScore = Math.round(
          (actualOverlaps / totalPossibleOverlaps) * 100
        );

        matches.push({
          user: {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profileImage: user.profileImage,
            bio: user.bio,
            institution: user.institution,
            experienceLevel: user.experienceLevel,
            availability: user.availability,
            learningMode: user.learningMode,
            rating: user.rating,
            completedExchanges: user.completedExchanges,
            teachSkills: user.teachSkills,
            learnSkills: user.learnSkills,
          },
          skillsTheyCanTeachYou: theyCanTeachYou,
          skillsYouCanTeachThem: youCanTeachThem,
          matchScore,
        });
      }
    }

    // Sort by match score descending
    matches.sort((a, b) => b.matchScore - a.matchScore);

    return res.status(200).json({ matches, total: matches.length });
  } catch (error) {
    console.error('Match error:', error.message);
    return res.status(500).json({ message: 'Server error finding matches.', error: error.message });
  }
};
