import TaskRegistry from './tasks/TaskRegistry'

const activeTask = TaskRegistry.getActiveTask()
const activeTaskSchema = activeTask.schema

// Flatten the named prompt templates (each { placeholders, template }) into
// a plain key -> string map, so existing consumers of Config.prompts.<name>
// (TextAnnotator.js, CustomCriteriasManager.js, promptConfiguration.js)
// keep working unchanged.
const promptsFromRegistry = Object.keys(activeTask.prompts.templates).reduce((acc, key) => {
  acc[key] = activeTask.prompts.templates[key].template
  return acc
}, {})

const Config = {
  review: {
    groupName: 'AnnotatorGPT',
    namespace: activeTaskSchema.namespace,
    urlParamName: activeTaskSchema.urlParamName,
    defaultLLM: 'generic',
    tags: activeTaskSchema.tags // Defined tags for the domain
  },
  prompts: promptsFromRegistry
}

export default Config
