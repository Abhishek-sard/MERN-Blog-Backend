export const getProfile = async (req, res) => {
    const user = req.user;
    res.json(user);
};

export const updateProfile = async (req, res) => {
    const user = req.user;
    const {name, bio, avatar} = req.body;
    if(name) user.name = name;
    if(bio) user.bio = bio;
    if(avatar) user.avatar = avatar;
    await user.save();
    res.json(user);
};