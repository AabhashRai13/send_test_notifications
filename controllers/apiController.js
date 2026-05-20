const TestingNotificationParams = require('../models/testNotificationParams');

class NotificationClickDebugController {
  printParams(req, res) {
    try {
      const { pathName, countryId, paymentId, projectId, filteredParams, initialParams, triggeredFrom } = req.body;

      if (!pathName || !countryId || !paymentId || !projectId || !filteredParams || !initialParams || !triggeredFrom) {
        return res.status(400).json({
          message: 'Missing required parameters: pathName, countryId, paymentId, projectId, filteredParams, initialParams, and triggeredFrom are required.',
        });
      }

      const testNotificationParams = new TestingNotificationParams({
        pathName,
        countryId,
        paymentId,
        projectId,
        filteredParams,
        initialParams,
        triggeredFrom,
      });

      console.log('Notification click debug received:', {
        pathName,
        projectId,
        triggeredFrom,
      });

      return res.status(200).json({
        message: 'Parameters received successfully.',
        data: testNotificationParams,
      });
    } catch (error) {
      console.error('Error in printParams:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}

module.exports = new NotificationClickDebugController();
