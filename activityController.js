const activityLogModel = require("../models/activityLogModel");

const getActivityLogs = async (req, res, next) => {
  try {
    const logs = await activityLogModel.listByOrganization(req.user.organizationId);
    return res.json(logs);
  } catch (error) {
    return next(error);
  }
};

module.exports = { getActivityLogs };
