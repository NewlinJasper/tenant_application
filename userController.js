const userModel = require("../models/userModel");

const getOrganizationUsers = async (req, res, next) => {
  try {
    const users = await userModel.getByOrganization(req.user.organizationId);
    return res.json(users);
  } catch (error) {
    return next(error);
  }
};

module.exports = { getOrganizationUsers };
