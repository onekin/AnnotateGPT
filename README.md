# AnnotateGPT

AnnotateGPT is a Chrome extension for **schema-driven, LLM-supported assessment of PDF documents**. You define a structured schema of elements to assess, and a Large Language Model locates textual evidence in the document that is evaluated against each element, producing colour-coded, text-anchored annotations and an exportable report.

Its primary and evaluated instance is **academic peer review**, where the schema is a set of review criteria. Because the domain-specific parts (the schema and the prompts) are isolated from the core, the same tool can be retargeted to other document-assessment tasks (see [Adapting AnnotateGPT to a new task](#adapting-annotategpt-to-a-new-task)).

## Main features

- **Configurable LLM endpoint.** AnnotateGPT works with any **OpenAI-API-compatible** endpoint. You set the endpoint URL and API key in the options page; on save, the tool queries the endpoint's `/models` route and lets you pick from the models it reports. This includes OpenAI, other compatible providers, and local/self-hosted model servers. ⚠️ VERIFY: confirm this matches the shipped options-page behaviour and update if the exact flow differs.
- **Colour-coded highlighting.** You define a review model (e.g. originality, relevance); each element maps to a highlight colour used during annotation.
- **AI or manual annotation.** Ask the LLM to annotate a criterion, or select text and annotate manually. Annotations carry a sentiment (strength/weakness) and a comment.
- **Annotation operations.** On an annotation: clarify (open question), fact-check, or raise social concerns; redo or save the answer.
- **Criterion operations.** Compile a summary of a criterion, or request alternative viewpoints; render the accumulated assessment.
- **Canvas view.** A global picture of the review across criteria and sentiments.
- **Review-draft generation.** Export an HTML review draft organised by criterion or by sentiment, with comments placed next to the manuscript quotes that justify them.
- **Sharing.** Data is stored locally and can be exported as JSON and imported by colleagues, who then see the same annotated view.

## Installation and setup (end users)

1. **Requirements:** Google Chrome, and an API key for an OpenAI-API-compatible LLM endpoint.
2. **Install:** from the [Chrome Web Store listing](https://chromewebstore.google.com/detail/annotategpt/gjocfhlnleefeikdcnebmohfkgckceip).
3. **Configure:** open the options page (right-click the toolbar icon → options), enter the endpoint and API key, save, and select a model.
4. **Allow local files:** in the extension's Details page, enable "Allow access to file URLs" so local PDFs can be annotated.
5. Open a PDF in Chrome and click the AnnotateGPT icon; a sidebar appears on the left.

Support: <xabier.garmendiad@ehu.eus>
Video demo: https://youtu.be/3FOdsqpyyDA ⚠️ VERIFY the canonical demo URL.

## How adaptability is supported

Everything domain-specific about "peer review" lives in **data**, not code. Two configuration files define a task, and one small registry decides which task is active. The rest of the codebase (PDF annotation, LLM calls, storage, sidebar UI) only ever reads `Config.review.*` / `Config.prompts.*` and does not know which task is running.

- **`⚠️ VERIFY path: tasks/peer-review/schema.json`** — *what is being assessed.* Defines, as data: the storage `namespace`/`urlParamName`; the tag vocabulary relating an element to its assessment level (`criteria` / `level` / `isCriteriaOf`); `defaultLevels` (the assessment scale, e.g. Strength / Minor weakness / Major weakness); `defaultElements`; and `standardTemplates` (importable presets).
- **`⚠️ VERIFY path: tasks/peer-review/prompts.json`** — *how the LLM is asked.* Named templates (`annotatePrompt`, `compilePrompt`, …), each with a declared placeholder list and a template string using `[TOKEN]` syntax. Swapping this file changes every LLM interaction's wording without touching `TextAnnotator.js` or `CustomCriteriasManager.js`.
- **`⚠️ VERIFY path: .../TaskRegistry.js`** — the single switch:

  ```js
  const TASKS = { 'peer-review': { schema, prompts } }
  const ACTIVE_TASK_ID = 'peer-review'
  ```

- **`⚠️ VERIFY path: .../Config.js`** — a compatibility shim that exports the same shape it always did (`Config.review.namespace`, `Config.review.tags`, `Config.prompts.annotatePrompt`, …), now sourced from `TaskRegistry` instead of hardcoded. Existing consumers (`TagManager.js`, `TextAnnotator.js`, `CustomCriteriasManager.js`, `ImportSchema.js`, `promptConfiguration.js`, `Prompt_Manager.js`) required no changes. ⚠️ VERIFY the consumer list against your actual imports.

## Adapting AnnotateGPT to a new task

To retarget the extension to a different document-assessment task:

1. **Add a schema file** describing the assessable elements and levels for the new task.
2. **Add a prompt-templates file** with the task's prompt wording (keep the placeholder names the core expects).
3. **Register the task**: add a key to `TASKS` and set `ACTIVE_TASK_ID` to it.

The domain-independent core (PDF overlay and highlighting, background service worker, LangChain LLM layer, local storage, report export) is reused unchanged. A worked second instance built this way is **DeceptionAnalyser** (deception detection via an argument schema of premises and critical questions): https://github.com/onekin/DeceptionAnalyser

### Known limitations (not yet fully data-driven)

Two parts still contain task-specific logic and would need code changes for a brand-new task:

- **`⚠️ VERIFY path: exporter/reviewModel.js`** — the report generator hardcodes level/group names in logic (e.g. `level === "Strength"`, `criterion === "Typos"`) rather than reading them from the schema.
- **`⚠️ VERIFY path: pages/promptConfiguration.html`** — the prompt-override settings UI has one fixed textarea per peer-review prompt, rather than being generated from the prompts file.

Making these schema-driven is the next extension point toward full task-agnosticism.

## Developers

### Architecture

A Chrome extension (Manifest V3) built with JavaScript, Node.js and Gulp. It follows the standard browser-extension architecture: content scripts manage the PDF view and annotations; a background service worker manages local storage and LLM communication (via the [LangChain JS](https://js.langchain.com/) library).

### Requirements

- Node.js `⚠️ VERIFY single correct version` (the previous README mentioned both v12.22 and 10.24.1 — state the one you actually build with)
- Gulp v4

### Build

```
$ npm install
$ gulp default
```

Run `$ gulp --watch` and load the `dist` directory into Chrome as an unpacked extension.

### Testing

⚠️ VERIFY and complete: document how to run the tests in `test/specs` (e.g. the `wdio` command from `wdio.conf.js`) and what they cover. If tests are currently minimal, state that honestly and note what is/ isn't covered — an empty "Testing" heading reads worse than a short honest description.

## License

Released under the MIT License. See [LICENSE](LICENSE).

## References

- Díaz, O., Garmendia, X., Pereira, J. *Streamlining the review process: AI-generated annotations in research manuscripts.* arXiv:2412.00281 (2024). ⚠️ VERIFY / add the SoftwareX citation once available.
