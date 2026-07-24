import schema from './peer-review/schema.json'
import prompts from './peer-review/prompts.json'

// One entry per registered task. To add a new task, create its schema.json
// and prompts.json under app/scripts/tasks/<taskId>/, import them here, and
// add an entry to TASKS. See app/scripts/tasks/deception-analysis/README.md
// for the recipe.
const TASKS = {
  'peer-review': {
    schema,
    prompts
  }
}

const ACTIVE_TASK_ID = 'peer-review'

class TaskRegistry {
  static getActiveTask () {
    return TASKS[ACTIVE_TASK_ID]
  }
}

export default TaskRegistry
