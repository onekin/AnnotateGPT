import schema from './peer-review/schema.json'

// One entry per registered task. To add a new task, create its schema.json
// (and, once implemented, prompts.json) under app/scripts/tasks/<taskId>/,
// import it here, and add it to TASKS. See
// app/scripts/tasks/deception-analysis/README.md for the recipe.
const TASKS = {
  'peer-review': {
    schema
  }
}

const ACTIVE_TASK_ID = 'peer-review'

class TaskRegistry {
  static getActiveTask () {
    return TASKS[ACTIVE_TASK_ID]
  }
}

export default TaskRegistry
