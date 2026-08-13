import schema from './tasks/schema.json'
import prompts from './tasks/prompts.json'

const promptsMap = Object.keys(prompts.templates).reduce((acc, key) => {
  acc[key] = prompts.templates[key].template
  return acc
}, {})

const Config = {
  review: {
    groupName: 'AnnotatorGPT',
    namespace: schema.namespace,
    urlParamName: schema.urlParamName,
    defaultLLM: 'generic',
    tags: schema.tags
  },
  prompts: promptsMap
}

export default Config
