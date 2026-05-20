const FromWhereParams = require('../models/fromWhereParams');

class SourceDebugController {
  printFromWhereParams(req, res) {
    try {
      const { triggeredFrom, response } = req.body;

      if (!response || !triggeredFrom) {
        return res.status(400).json({
          message: 'Missing required parameters: response and triggeredFrom are required.',
        });
      }

      const fromWhereParams = new FromWhereParams({ triggeredFrom, response });

      console.log('Source debug received:', { triggeredFrom });

      return res.status(200).json({
        message: 'Parameters received successfully.',
        data: fromWhereParams,
      });
    } catch (error) {
      console.error('Error in printFromWhereParams:', error);
      return res.status(500).json({ message: 'Internal Server Error' });
    }
  }
}

module.exports = new SourceDebugController();
