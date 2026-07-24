const TaskRegistry = require('../../tasks/TaskRegistry').default

// Compatibility shim: this module used to be DefaultCriteria.json.
// It now re-exports the active task's default schema data so that
// existing consumers (TagManager.js, model/schema/Review.js,
// CustomCriteriasManager.js) keep working without changes.
const schema = TaskRegistry.getActiveTask().schema

module.exports = {
  criteria: schema.defaultElements,
  defaultLevels: schema.defaultLevels
}
