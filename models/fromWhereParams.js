// Captures lightweight client source/debug events.
class FromWhereParams {
  constructor({ triggeredFrom, response }) {
    this.response = response;
    this.triggeredFrom = triggeredFrom;
  }
}

module.exports = FromWhereParams;
