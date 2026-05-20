// Captures debug data sent by the client after a notification is opened.
class TestingNotificationParams {
  constructor({ pathName, countryId, paymentId, projectId, filteredParams, initialParams, triggeredFrom }) {
    this.pathName = pathName;
    this.countryId = countryId;
    this.paymentId = paymentId;
    this.projectId = projectId;
    this.filteredParams = filteredParams;
    this.initialParams = initialParams;
    this.triggeredFrom = triggeredFrom;
  }
}

module.exports = TestingNotificationParams;
