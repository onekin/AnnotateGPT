import schema from './tasks/peer-review/schema.json'
import prompts from './tasks/peer-review/prompts.json'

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
