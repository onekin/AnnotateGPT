# Task: Deception Analysis (pointer / not yet implemented)

This folder is a placeholder documenting what a **second task instance**
would look like once the AnnotateGPT core is retargeted away from academic
peer review. It is referenced by
[app/scripts/tasks/TaskRegistry.js](../TaskRegistry.js) as the worked example
for the "Adapting AnnotateGPT to a new task" recipe in the main
[README.md](../../../../README.md).

Nothing under this folder is loaded by the extension yet — `TaskRegistry`'s
`ACTIVE_TASK_ID` still points at `peer-review`. To actually implement this
task, follow the 3-step recipe in the README and add:

## `schema.json` (sketch)

Instead of *criteria* with *sentiment levels* (Strength / Minor weakness /
Major weakness), a deception-analysis task would assess *premises* against
*critical questions*, for example:

```json
{
  "taskId": "deception-analysis",
  "displayName": "Deception Analysis",
  "namespace": "deception",
  "urlParamName": "dag",
  "tags": {
    "grouped": { "group": "premise", "subgroup": "assessment", "relation": "isAssessmentOf" }
  },
  "elementLabel": "premise",
  "elementLabelPlural": "premises",
  "defaultLevels": [
    { "name": "Supported", "description": "" },
    { "name": "Questionable", "description": "" },
    { "name": "Unsupported", "description": "" }
  ],
  "defaultElements": [
    { "name": "Source credibility", "group": "Critical Questions", "description": "Is the source of the claim credible?", "levels": [], "custom": true }
  ],
  "standardTemplates": []
}
```

## `prompts.json` (sketch)

Same named-template format as peer-review, with placeholders relevant to
this domain, e.g. `{criterion}` becomes `{premise}`, and the JSON response
contract asks the LLM to judge "Supported / Questionable / Unsupported"
instead of "Met / Partially Met / Not met".

## Known limitation to be aware of

The review-draft report generator
([app/scripts/exporter/reviewModel.js](../../exporter/reviewModel.js)) is
**not** part of this config layer — it hardcodes the peer-review level
names (`Strength`, `Minor weakness`, `Major weakness`) and criterion/group
names (`Typos`, `Presentation`) as JavaScript getters, not data. A
deception-analysis task would need its own report generator; reusing
`reviewModel.js` as-is will not produce meaningful output for a different
level vocabulary. See the README's "Known limitations" note for details.
