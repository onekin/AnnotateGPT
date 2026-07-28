# AnnotateGPT

AnnotateGPT is a Chrome extension for **schema-driven, LLM-supported assessment of PDF documents**. You define a structured schema of elements to assess, and a Large Language Model locates textual evidence in the document that is evaluated against each element, producing colour-coded, text-anchored annotations and an exportable report.

Its primary and evaluated instance is **academic peer review**, where the schema is a set of review criteria. Because the domain-specific parts (the task's schema and prompts) are isolated from the core in configuration files, the same tool can be retargeted to other document-assessment tasks (see [Adapting AnnotateGPT to a new task](#adapting-annotategpt-to-a-new-task)).

## Main features

- **Configurable LLM endpoint.** AnnotateGPT works with any **OpenAI-API-compatible** endpoint. You set the endpoint and API key in the options page; on save, the tool queries the endpoint's `/models` route and lets you pick from the models it reports. This includes OpenAI, other compatible providers, and local/self-hosted model servers. <!-- VERIFY: confirm this matches the shipped options-page flow -->
- **Colour-coded highlighting.** You define a review model (e.g. originality, relevance); each element maps to a highlight colour used during annotation.
- **AI or manual annotation.** Ask the LLM to annotate a criterion, or select text and annotate manually. Annotations carry a sentiment (strength/weakness) and a comment.
- **Annotation operations.** On an annotation: clarify (open question), fact-check, or raise social concerns; redo or save the answer.
- **Criterion operations.** Compile a summary of a criterion, or request alternative viewpoints; render the accumulated assessment.
- **Canvas view.** A global picture of the review across criteria and sentiments.
- **Review-draft generation.** Export an HTML review draft organised by criterion or by sentiment, with comments placed next to the manuscript quotes that justify them.
- **Sharing.** Data is stored locally and can be exported as JSON and imported by colleagues, who then see the same annotated view.

---

# END-USERS MANUAL

AnnotateGPT is designed to streamline the academic peer-review process by pre-annotating manuscripts using AI-generated highlights. This section walks a reviewer through installation, setup, and day-to-day use.

## Installation and setup

Follow these steps to get AnnotateGPT up and running.

### Step 1: Requirements

Ensure your computer and you meet the minimum requirements for running AnnotateGPT.

- Google Chrome browser.
- An API key for an **OpenAI-API-compatible** LLM endpoint. This includes OpenAI, other compatible providers, and local/self-hosted model servers. <!-- VERIFY: the old manual listed only "OpenAI or Anthropic API key" and specific models (GPT-4, Claude 2.0); the shipped tool targets any OpenAI-API-compatible endpoint. Confirm the exact provider wording before publishing. -->

### Step 2: Install the extension

- Open your web browser and navigate to the [AnnotateGPT extension page on the Chrome Web Store](https://chromewebstore.google.com/detail/annotategpt/gjocfhlnleefeikdcnebmohfkgckceip).
- Click **Add to Chrome** / **Install** to begin installation.
- Once installation completes, an AnnotateGPT icon appears in your browser's toolbar, indicating the extension was installed successfully.

### Step 3: Setup

Open AnnotateGPT's options page by right-clicking the AnnotateGPT toolbar icon.

[![options](https://private-user-images.githubusercontent.com/31988855/319519400-911b49b6-d45b-4e93-b37a-f106a0b10c0d.PNG)](https://private-user-images.githubusercontent.com/31988855/319519400-911b49b6-d45b-4e93-b37a-f106a0b10c0d.PNG)

On this page, complete the following:

1. Select/enter your LLM endpoint and include your API key. On save, the tool queries the endpoint's `/models` route; pick a model from those it reports. <!-- VERIFY: the old screenshot showed a fixed "Select your Large Language Model" dropdown; confirm it matches the shipped endpoint + /models picker flow. -->

[![config](https://private-user-images.githubusercontent.com/31988855/319520213-e80f7204-394c-4a89-86c0-8997b7b593ae.PNG)](https://private-user-images.githubusercontent.com/31988855/319520213-e80f7204-394c-4a89-86c0-8997b7b593ae.PNG)

After that, open the **Details** panel of the extension. You can find this page by opening **Manage extensions** and then clicking **Details** on AnnotateGPT. On the details page, enable **Allow access to file URLs**.

[![allowaccess](https://private-user-images.githubusercontent.com/31988855/319525284-22fa5dcd-0b8b-4336-a410-84a192ce0eb8.PNG)](https://private-user-images.githubusercontent.com/31988855/319525284-22fa5dcd-0b8b-4336-a410-84a192ce0eb8.PNG)

Finally, open a PDF file from your local system in the browser and click the AnnotateGPT icon. The extension runs and a sidebar appears on the left of the page.

[![example](https://private-user-images.githubusercontent.com/31988855/319533622-877a0eaf-392d-48b9-901b-3b60008f2643.PNG)](https://private-user-images.githubusercontent.com/31988855/319533622-877a0eaf-392d-48b9-901b-3b60008f2643.PNG)

If you encounter any difficulties reaching this point, please don't hesitate to contact <xabier.garmendiad@ehu.eus>.

## Getting started

You can create a new review model (a set of review criteria) by clicking the arrow shown in the next figure:

[![review](https://private-user-images.githubusercontent.com/31988855/319540484-5720b84a-a358-45b2-9d39-0e824943e5ca.PNG)](https://private-user-images.githubusercontent.com/31988855/319540484-5720b84a-a358-45b2-9d39-0e824943e5ca.PNG)

AnnotateGPT offers three ways to create a review model:

- **Create review model.** Creates an empty review model to which you later add criteria, each with a name and description.
- **Import review model.** Imports a previously exported AnnotateGPT review model.
- **Standard review model.** Provides review-criteria templates derived from [The ACM SIGSOFT Empirical Standards for Software Engineering](https://www2.sigsoft.org/EmpiricalStandards/tools/).

After choosing an option, give the review model a name — for example, the conference/journal the paper belongs to.

[![caise](https://private-user-images.githubusercontent.com/31988855/319551737-f0b3fa24-00b0-488a-9a09-f70c097cd337.PNG)](https://private-user-images.githubusercontent.com/31988855/319551737-f0b3fa24-00b0-488a-9a09-f70c097cd337.PNG)

The new review model then appears in the sidebar:

[![caisecri](https://private-user-images.githubusercontent.com/31988855/319553135-f8aceef7-5b87-449f-ae52-55ca631feb51.PNG)](https://private-user-images.githubusercontent.com/31988855/319553135-f8aceef7-5b87-449f-ae52-55ca631feb51.PNG)

## Features and functionality

While reviewing with AnnotateGPT there are three components: **Annotation**, **Review criteria**, and the **Review**.

### Annotation management

Annotation can be performed by two actors: the reviewer and the LLM.

- **Annotations by the reviewer.** Select text in the PDF and click the criterion button in the sidebar to create your own annotation.

[![annotation](https://private-user-images.githubusercontent.com/31988855/319568157-c5534a68-6d26-4794-ba68-9ce2acf24d1b.PNG)](https://private-user-images.githubusercontent.com/31988855/319568157-c5534a68-6d26-4794-ba68-9ce2acf24d1b.PNG)

- **Annotations by the LLM.** Ask the LLM to annotate a criterion; it returns excerpts evidencing that criterion.

[![LLMannotation](https://private-user-images.githubusercontent.com/31988855/319608950-6b9fe204-5223-4cce-b36e-2a3845c2f9ce.PNG)](https://private-user-images.githubusercontent.com/31988855/319608950-6b9fe204-5223-4cce-b36e-2a3845c2f9ce.PNG)

The number of annotations the LLM returns can be set on the extension's options page. Double-click an annotation to see its details, including the sentiment associated with the annotation and a comment field.

[![det](https://private-user-images.githubusercontent.com/31988855/319614232-78e34a8a-006b-41a3-9118-c2880287ed67.PNG)](https://private-user-images.githubusercontent.com/31988855/319614232-78e34a8a-006b-41a3-9118-c2880287ed67.PNG)

You can also set the sentiment and comments for annotations you created yourself. Comments can be written manually, or you can ask the LLM about the annotated content by right-clicking the annotation:

[![annotation](https://private-user-images.githubusercontent.com/31988855/319623903-b5f4a22e-ca81-487f-9b07-08a354bcd7d7.PNG)](https://private-user-images.githubusercontent.com/31988855/319623903-b5f4a22e-ca81-487f-9b07-08a354bcd7d7.PNG)

The available annotation operations are:

- **Clarify.** Ask the LLM an open question to clarify doubts about the annotation content.
- **Fact checking.** Ask the LLM about the veracity of the text in the annotation.
- **Social judging.** Ask the LLM to raise social concerns about the annotated text.
- **Render.** Displays the same window as double-clicking.
- **Delete.** Removes the annotation.

Questions asked to the LLM open the following window with different options:

[![answer](https://private-user-images.githubusercontent.com/31988855/319628100-e6c17a92-23b0-4945-b4fe-6a3e0eaa90ae.PNG)](https://private-user-images.githubusercontent.com/31988855/319628100-e6c17a92-23b0-4945-b4fe-6a3e0eaa90ae.PNG)

- **Redo.** Repeats the question to the LLM.
- **Save.** Saves the answer into the annotation comment.

### Review criteria management

Criteria are created from the sidebar. The next figure shows the buttons (1) to create a criteria group and (2) to create a new criterion.

[![criterion](https://private-user-images.githubusercontent.com/31988855/319642361-a5129c63-2356-4654-b5a0-63439c869f65.PNG)](https://private-user-images.githubusercontent.com/31988855/319642361-a5129c63-2356-4654-b5a0-63439c869f65.PNG)

When creating a criterion you provide a **name** and a **description**, both of which matter because they are later used when prompting the LLM.

[![new](https://private-user-images.githubusercontent.com/31988855/319651006-22fdcdde-ddb5-473a-a754-62af86e80e33.PNG)](https://private-user-images.githubusercontent.com/31988855/319651006-22fdcdde-ddb5-473a-a754-62af86e80e33.PNG)

You can modify a criterion's name by double-clicking its button. This opens a window where you can edit the label and the description:

[![modfi](https://private-user-images.githubusercontent.com/31988855/319652763-9bbb9d8b-3214-4366-baca-1c480e3f3c05.PNG)](https://private-user-images.githubusercontent.com/31988855/319652763-9bbb9d8b-3214-4366-baca-1c480e3f3c05.PNG)

#### Operations with review criteria

Right-clicking a criterion button shows four options:

[![newa](https://private-user-images.githubusercontent.com/31988855/319660122-ceeeb2bd-caf6-4e33-8848-e2c3ecb23d8d.PNG)](https://private-user-images.githubusercontent.com/31988855/319660122-ceeeb2bd-caf6-4e33-8848-e2c3ecb23d8d.PNG)

The operations that can be performed on a criterion are:

- **Annotate.** Ask the LLM to create annotations for the criterion.
- **Compile.** Ask the LLM for a summary of the criterion, using the PDF content and the annotations.
- **Viewpoints.** Ask the LLM for alternative viewpoints on the current criterion assessment.
- **Render.** Displays the assessments made for the criterion — the annotations, plus the compilation and viewpoints if they were saved when returned by the LLM.

In the following image you can see an example of using Compile:

[![met](https://private-user-images.githubusercontent.com/31988855/319963534-c1545e54-f193-42d9-8a14-50c4f6f72dc9.PNG)](https://private-user-images.githubusercontent.com/31988855/319963534-c1545e54-f193-42d9-8a14-50c4f6f72dc9.PNG)

- **Redo.** Repeats the question to the LLM.
- **Save answer.** Saves the answer into the annotation comment.

Saved answers can be viewed with the Render option and are also included in the review draft.

[![example](https://private-user-images.githubusercontent.com/31988855/319966276-f2c9d53e-b0a1-423f-90f4-a874f7ae25fb.PNG)](https://private-user-images.githubusercontent.com/31988855/319966276-f2c9d53e-b0a1-423f-90f4-a874f7ae25fb.PNG)

### Review management

AnnotateGPT provides different tools for managing the review. While working, you can ask for review drafts or consult the current status through a Canvas view.

[![toolbar](https://private-user-images.githubusercontent.com/31988855/319970232-a82e4f62-986c-4b79-a78d-bec71cb297b6.PNG)](https://private-user-images.githubusercontent.com/31988855/319970232-a82e4f62-986c-4b79-a78d-bec71cb297b6.PNG)

#### Review drafts

There are two types of review draft: **by criteria** and **by sentiment**. Both are exported in HTML and can be viewed in a browser. Here is a review example for a paper associated with AnnotateGPT: [[Example](https://drive.google.com/file/d/1xcjVmIWyr9Gpu5A8FS065dTbCe9uHziE/view?usp=sharing)].

[![review](https://private-user-images.githubusercontent.com/31988855/320003713-e3f3edd6-583a-4c61-bb3f-71caf509097b.PNG)](https://private-user-images.githubusercontent.com/31988855/320003713-e3f3edd6-583a-4c61-bb3f-71caf509097b.PNG)

#### Canvas view

The Canvas view tracks the current status of the review by the annotations and their sentiment.

[![status](https://private-user-images.githubusercontent.com/31988855/320005535-b1205497-1e44-4832-9640-40d741c5064f.PNG)](https://private-user-images.githubusercontent.com/31988855/320005535-b1205497-1e44-4832-9640-40d741c5064f.PNG)

#### Delete all annotations

Deletes all annotations of the current manuscript.

#### Settings

From here you can access the options page and the prompt configuration page, where you can customise and adapt the prompts. <!-- VERIFY: the prompt-configuration UI is currently one fixed textarea per peer-review prompt; see Known limitations. -->

## Support and resources

- Support email: <xabier.garmendiad@ehu.eus>
- Video demo: https://youtu.be/3FOdsqpyyDA

---

# DEVELOPERS MANUAL

## Architecture overview

AnnotateGPT is a browser extension developed with web technologies: JavaScript, Node.js and Gulp. It is built on the latest manifest version ([Manifest V3](https://developer.chrome.com/docs/extensions/develop/migrate/what-is-mv3)).

It follows the standard browser-extension architecture: content-script modules manage the PDF/web content, and background scripts (a service worker) manage local storage and LLM communication. Review data is stored locally in the browser and can be exported to / imported from a JSON file for sharing.

## How adaptability is supported

Everything domain-specific about "peer review" lives in **data**, not code. Each task is a folder under `app/scripts/tasks/` containing two configuration files, and a small registry selects which task is active. The rest of the codebase (PDF annotation, LLM calls, storage, sidebar UI) only ever reads `Config.review.*` / `Config.prompts.*` and does not know which task is running.

```
app/scripts/
  tasks/
    peer-review/          # default, reference task
      schema.json         # what is assessed
      prompts.json        # how the LLM is asked
      templates/          # importable review-model presets
    deception-analysis/   # second task (see Known limitations)
      README.md
  TaskRegistry.js         # selects the active task
  Config.js               # compatibility shim exposing the active task
```

- **`app/scripts/tasks/peer-review/schema.json`** — *what is being assessed.* Defines, as data: the storage `namespace`/`urlParamName`; the tag vocabulary relating an element to its assessment level (`criteria` / `level` / `isCriteriaOf`); the assessment scale (e.g. Strength / Minor weakness / Major weakness); the default assessable elements; and the importable standard templates. <!-- VERIFY exact key names against the shipped schema.json -->
- **`app/scripts/tasks/peer-review/prompts.json`** — *how the LLM is asked.* Named templates (`annotatePrompt`, `compilePrompt`, ...), each with a declared placeholder list and a template string using `[TOKEN]` syntax. Swapping this file changes every LLM interaction's wording without touching `TextAnnotator.js` or `CustomCriteriasManager.js`.
- **`app/scripts/TaskRegistry.js`** — the single switch:

  ```js
  const TASKS = { 'peer-review': { schema, prompts } }
  const ACTIVE_TASK_ID = 'peer-review'
  ```

- **`app/scripts/Config.js`** — a compatibility shim that exports the same shape it always did (`Config.review.namespace`, `Config.review.tags`, `Config.prompts.annotatePrompt`, ...), now sourced from `TaskRegistry` instead of being hardcoded. Existing consumers required no changes.

## Adapting AnnotateGPT to a new task

To retarget the extension to a different document-assessment task:

1. **Add a task folder** under `app/scripts/tasks/<your-task>/`.
2. **Add `schema.json`** describing the assessable elements and levels for the new task.
3. **Add `prompts.json`** with the task's prompt wording (keep the placeholder names the core expects).
4. **Register the task**: add a key to `TASKS` in `TaskRegistry.js` and set `ACTIVE_TASK_ID` to it.

The domain-independent core (PDF overlay and highlighting, background service worker, LangChain LLM layer, local storage, report export) is reused unchanged. A worked second instance built along these lines is **DeceptionAnalyser** (deception detection via an argument schema of premises and critical questions): https://github.com/onekin/DeceptionAnalyser

### Known limitations (not yet fully data-driven)

The `tasks/deception-analysis/` folder is currently a stub (README only) illustrating where a second task would live; the schema and prompt files are not yet provided. In addition, two parts of the core still contain peer-review-specific logic and would need code changes for a brand-new task:

- **`app/scripts/exporter/reviewModel.js`** — the report generator hardcodes level/group names in logic (e.g. `level === "Strength"`, `criterion === "Typos"`) rather than reading them from the schema. <!-- VERIFY exact path/filename -->
- **`app/scripts/pages/promptConfiguration.html`** — the prompt-override settings UI has one fixed textarea per peer-review prompt, rather than being generated from `prompts.json`. <!-- VERIFY exact path/filename -->

Making these schema-driven is the next extension point toward full task-agnosticism.

## Development environment

To build from source you need Node.js and Gulp:

- Node.js <!-- VERIFY single correct version; the old README mentioned both v12.22 and 10.24.1 -->
- Gulp v4

## Library documentation

AnnotateGPT uses [LangChain JS](https://js.langchain.com/docs/get_started/introduction) for LLM communication.

## Code structure

The code is organised as follows:

[![structure](https://private-user-images.githubusercontent.com/31988855/319989845-c57efbff-0919-40ad-9ee2-7be7f52970ce.PNG)](https://private-user-images.githubusercontent.com/31988855/319989845-c57efbff-0919-40ad-9ee2-7be7f52970ce.PNG)

These are the main components:

- **images.** Images bundled within the browser extension.
- **pages.** The HTML files of the extension.
- **resources.** Templates and the `pdf.js` library used to process PDFs.
- **scripts.** The main component; the scripts that make the extension work. Following the web-extension architecture, the main entry points are:
  - Content script: `contentScript.js`, executed when a PDF is opened. <!-- VERIFY: the old README said "executed when MindMeister is accessed" — a copy-paste leftover from another project. Corrected here; confirm against source. -->
  - Service worker: `background.js`, initialises the background scripts that enable communication.
  - Options file: `options.js`, executed when the options page is opened.
  - The remaining scripts are organised into folders (below).
- **contentScript folder.** Scripts executed in the PDF view.
  - `contentAnnotator` → `TextAnnotator.js`, where annotations are managed.
  - `specific` → functions associated with the review criteria.
  - `TagManager.js` → creates the review-criteria buttons.
  - `llm` → scripts that establish communication with LangChain.

## Building and testing

To compile the project, run the following, making sure you have the Node.js and Gulp versions specified in the Development environment section:

```
$ npm install
$ gulp default
```

## Usage

Run `$ gulp --watch` and load the `dist` directory into Chrome as an unpacked extension.

## Entryfiles (bundles)

Two kinds of entryfiles create bundles:

1. All JS files in the root of the `./app/scripts` directory.
2. All CSS/SCSS/LESS files in the root of the `./app/styles` directory.

## Tasks

### Build

```
$ gulp
```

| Option         | Description                                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `--watch`      | Starts a livereload server and watches all assets. To reload the extension on change, include `livereload.js` in your bundle.  |
| `--production` | Minifies all assets.                                                                                                           |
| `--verbose`    | Logs additional data to the console.                                                                                           |
| `--vendor`     | Compiles the extension for different vendors (chrome, firefox, opera, edge). Default: chrome.                                  |
| `--sourcemaps` | Forces the creation of sourcemaps. Default: `!production`.                                                                      |

### pack

Zips your `dist` directory and saves it in the `packages` directory.

```
$ gulp pack --vendor=firefox
```

### Version

Increments the version number in `manifest.json` and `package.json`, commits the change to git, and adds a git tag.

```
$ gulp patch      // => 0.0.X
```

or

```
$ gulp feature    // => 0.X.0
```

or

```
$ gulp release    // => X.0.0
```

## Globals

The build tool defines a variable named `process.env.NODE_ENV` in your scripts. It is set to `development` unless you pass the `--production` option.

## Testing

<!-- VERIFY and complete: document how to run the tests in test/specs (e.g. the wdio command from wdio.conf.js) and what they cover. If tests are minimal, say so honestly rather than leaving this empty. -->

## Contribution guidelines

To contribute, please contact <xabier.garmendiad@ehu.eus>.

## Roadmap and future plans

This project was developed in a research setting. The aim is to explore the benefits of AI for document assessment; future plans focus on evaluating the artifact in real settings (e.g. within a reviewing venue) and on reducing the external-LLM dependency through open-source and local models.

## License

Released under the MIT License. See [LICENSE](LICENSE).

## References

- Diaz, O., Garmendia, X., Pereira, J. *Streamlining the review process: AI-generated annotations in research manuscripts.* arXiv:2412.00281 (2024). <!-- Add the SoftwareX citation once available. -->
