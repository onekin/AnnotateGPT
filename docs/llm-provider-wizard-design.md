# LLM Provider Wizard — UI Design Document

## Overview

The AI configuration UI replaces the previous dropdown + flat form approach with a **3-step progressive wizard**. The goal is to make LLM setup approachable for non-technical end users: instead of requiring knowledge of concepts like "endpoint URL" or "base URL", the user simply picks a logo, pastes a key, and picks a model.

The wizard is implemented across three files:
- [`app/pages/options.html`](../app/pages/options.html) — HTML structure
- [`app/scripts/options/Options.js`](../app/scripts/options/Options.js) — logic (`initEndpointManagement`)
- [`app/styles/options.scss`](../app/styles/options.scss) — CSS classes (`llm-*`, `provider-*`)

---

## Design Principles

| Principle | Application |
|---|---|
| **Progressive disclosure** | Only show what the user needs at each moment. Steps 2 and 3 are hidden until needed. |
| **Recognition over recall** | Provider cards with icon + name instead of a text dropdown of URLs. |
| **Contextual help** | "Where do I get one? ↗" link opens the exact API key page for the selected provider. |
| **Smart defaults** | Base URL is pre-filled automatically for known providers. Only shown for Custom/Local. |
| **Inline feedback** | Loading indicator during connection; ✅/⚠️ summary badge after. |
| **State persistence** | On page load, the previously configured provider is auto-selected and jumps straight to step 3. |

---

## Step-by-Step Flow

```
┌──────────────────────────────────────────────────────────┐
│  Step 1 — always visible                                  │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐                    │
│  │  🤖  │ │  ✨  │ │  ⚡  │ │  🔀  │  …                 │
│  │OpenAI│ │Gemini│ │ Groq │ │OpenR │                    │
│  └──────┘ └──────┘ └──────┘ └──────┘                    │
└──────────────────────────────────────────────────────────┘
          │ click a card
          ▼
┌──────────────────────────────────────────────────────────┐
│  Step 2 — revealed on provider click                      │
│  ┌─────────────────────────────────┐  ┌──────────┐       │
│  │ Paste your OpenAI API key here  │  │ Connect  │       │
│  └─────────────────────────────────┘  └──────────┘       │
│  Where do I get one? ↗                                   │
│  [Base URL field — only for Local/Custom]                 │
│  ⏳ Connecting and fetching models…                       │
└──────────────────────────────────────────────────────────┘
          │ click Connect (success)
          ▼
┌──────────────────────────────────────────────────────────┐
│  Step 3 — revealed after successful connection            │
│  ┌──────────────────────────────────────────┐            │
│  │ gpt-4o                              ▼    │            │
│  └──────────────────────────────────────────┘            │
│  ✅ Connected to OpenAI                                   │
│  ← Change provider                        [Remove]        │
└──────────────────────────────────────────────────────────┘
```

### Already-configured provider (skip to step 3)

When loading the page, `savedEndpoints` is fetched from storage first. If a provider card matches a saved endpoint, it renders with a **"✓ Configured"** badge and clicking it jumps directly to step 3 (bypassing step 2).

```
Click card with "✓ Configured"  →  showStep3(existingSaved)  (step 2 never shown)
```

---

## HTML Structure

```html
<!-- Step 1: always rendered -->
<div class="llm-step">
  <div class="llm-step-header">
    <span class="llm-step-number">1</span>
    <span class="llm-step-title">Choose your AI provider</span>
  </div>
  <div class="provider-grid" id="providerGrid"></div>  <!-- filled by JS -->
</div>

<!-- Step 2: hidden until provider selected -->
<div class="llm-step" id="step2" style="display:none;">
  <div class="llm-step-header">
    <span class="llm-step-number">2</span>
    <span class="llm-step-title">Enter your API key</span>
    <a id="apiKeyHelpLink" href="#" target="_blank" class="llm-help-link">Where do I get one? ↗</a>
  </div>
  <div class="llm-api-row">
    <input type="password" id="endpointAPIKey" />
    <button id="saveEndpointButton">Connect</button>
  </div>
  <div id="endpointURLGroup" style="display:none;">  <!-- only for Local/Custom -->
    <input type="text" id="endpointURL" placeholder="e.g., http://localhost:11434/v1" />
  </div>
  <div id="modelsLoadingIndicator" class="llm-loading" style="display:none;">
    ⏳ Connecting and fetching models…
  </div>
</div>

<!-- Step 3: hidden until connection succeeds -->
<div class="llm-step" id="step3" style="display:none;">
  <div class="llm-step-header">
    <span class="llm-step-number">3</span>
    <span class="llm-step-title">Choose a model</span>
  </div>
  <select id="modelDropdown" disabled></select>
  <div id="currentConfigSummary" class="llm-summary" style="display:none;"></div>
  <button id="changeProviderButton">← Change provider</button>
  <button id="deleteEndpointButton" style="display:none;">Remove</button>
</div>
```

---

## Provider Card

Each card is generated dynamically by `renderProviders()`. The card structure is:

```html
<div class="provider-card [selected]" data-id="preset_openai">
  <span class="provider-icon">🤖</span>
  <div class="provider-name">OpenAI</div>
  <div class="provider-desc">GPT-4, GPT-4o…</div>   <!-- or "✓ Configured" -->
</div>
```

**States:**

| Class | Trigger | Visual |
|---|---|---|
| _(none)_ | default | 2px `#dee2e6` border |
| `:hover` | mouse over | border → `#6c757d`, subtle shadow |
| `.selected` | clicked / already configured | border → `#343a40`, ring shadow |

The grid uses CSS `auto-fill` so it reflows naturally across different page widths:

```scss
.provider-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
  gap: 10px;
}
```

---

## Provider Data Model

Each provider is a plain object defined in `Options.js`:

```js
{
  id: 'preset_openai',          // stable ID, also used as storage key until saved
  name: 'OpenAI',               // display name
  icon: '🤖',                   // emoji icon shown in card
  desc: 'GPT-4, GPT-4o…',      // subtitle shown before configuration
  url: 'https://api.openai.com/v1',  // pre-filled base URL (empty for Custom)
  needsKey: true,               // whether to require an API key
  keyUrl: 'https://platform.openai.com/api-keys'  // direct link to key page
}
```

**Built-in providers:**

| id | name | icon | Base URL |
|---|---|---|---|
| `preset_openai` | OpenAI | 🤖 | `https://api.openai.com/v1` |
| `preset_gemini` | Google Gemini | ✨ | `https://generativelanguage.googleapis.com/v1beta/openai` |
| `preset_groq` | Groq | ⚡ | `https://api.groq.com/openai/v1` |
| `preset_openrouter` | OpenRouter | 🔀 | `https://openrouter.ai/api/v1` |
| `preset_deepseek` | DeepSeek | 🔬 | `https://api.deepseek.com/v1` |
| `preset_mistral` | Mistral AI | 💨 | `https://api.mistral.ai/v1` |
| `preset_together` | Together AI | 🌐 | `https://api.together.xyz/v1` |
| `preset_custom` | Local / Custom | 🖥️ | _(empty — user types it)_ |

---

## Logic Flow (Options.js)

### Initialization

```
loadSavedEndpoints()
  └─► renderProviders()          // marks already-saved cards with "✓ Configured"
        └─► getSelectedEndpoint()
              └─► if found → highlight card + showStep3(saved)
```

### Step 1 → Step 2: `selectProvider(provider, existingSaved)`

```
if existingSaved:
  currentEndpointId = existingSaved.id
  showStep3(existingSaved)        // skip step 2
else:
  show #step2
  pre-fill apiKeyInput placeholder with provider name
  set apiKeyHelpLink.href = provider.keyUrl
  if provider.id === 'preset_custom': show #endpointURLGroup
  focus apiKeyInput
```

### Step 2 → Step 3: `saveButton click`

```
url = provider.url  (or manual input if Custom)
validate url not empty
show loadingIndicator, disable saveButton
sendMessage(saveEndpointAndFetchModels, { endpoint })
  ├─ success → currentEndpointId = savedId
  │            hide step2, loadSavedEndpoints(), showStep3()
  └─ error   → errorAlert("Failed to connect: …")
```

### `showStep3(ep)`

```
show #step3, show deleteButton
getCachedModels(ep.id)
  ├─ models found → populateModelDropdown(), summary = "✅ Connected to <name>"
  └─ no models    → summary = "⚠️ No models found. Check your API key."
```

### `populateModelDropdown(models, endpointId)`

```
fill <select> with model options
getSelectedModel(endpointId) → restore previously selected model
```

### Navigation actions

| Action | Handler | Effect |
|---|---|---|
| Model changed | `modelDropdown change` | `setSelectedModel(endpointId, model)` persisted to storage |
| "← Change provider" | `changeButton click` | hide step2+step3, deselect all cards, reset state |
| "Remove" | `deleteButton click` | confirm dialog → `deleteEndpoint` → hide step2+step3, re-render grid |

---

## CSS Classes Reference

| Class | Element | Purpose |
|---|---|---|
| `.llm-step` | `<div>` | Container for each step, bottom margin |
| `.llm-step-header` | `<div>` | Flex row: number badge + title + optional help link |
| `.llm-step-number` | `<span>` | Dark circular badge with step number |
| `.llm-step-title` | `<span>` | Bold step label |
| `.llm-help-link` | `<a>` | Pushed to the right with `margin-left: auto` |
| `.provider-grid` | `<div>` | CSS grid, auto-fill columns min 130px |
| `.provider-card` | `<div>` | Individual provider tile, border + border-radius |
| `.provider-card.selected` | `<div>` | Active/configured state: dark border + ring shadow |
| `.provider-icon` | `<span>` | Large emoji (1.8rem) |
| `.provider-name` | `<div>` | Small bold label (0.78rem) |
| `.provider-desc` | `<div>` | Tiny muted description (0.7rem) |
| `.llm-api-row` | `<div>` | Flex row: input fills remaining space, button fixed |
| `.llm-loading` | `<div>` | Muted small text for connection progress |
| `.llm-summary` | `<div>` | Coloured status pill after connection (green left border) |

---

## Storage Integration

All state is persisted via `chrome.runtime.sendMessage` to the background service worker (`LLM_Manager.js`), which writes to `chrome.storage.sync`.

| Message command | Purpose |
|---|---|
| `getEndpoints` | Load all saved endpoints on page open |
| `getSelectedEndpoint` | Restore last active endpoint |
| `saveEndpointAndFetchModels` | Save endpoint + call `/models` + cache results |
| `getCachedModels` | Load model list for step 3 |
| `getSelectedModel` | Restore last selected model in dropdown |
| `setSelectedModel` | Persist model selection on dropdown change |
| `deleteEndpoint` | Remove endpoint + clear selection |

---

## Extending: Adding a New Provider

Add one object to the `providers` array in `initEndpointManagement()`:

```js
{
  id: 'preset_myprovider',
  name: 'My Provider',
  icon: '🚀',
  desc: 'Short description',
  url: 'https://api.myprovider.com/v1',
  needsKey: true,
  keyUrl: 'https://myprovider.com/dashboard/api-keys'
}
```

No other code changes are required. The card will appear in the grid automatically, the URL will be pre-filled in step 2, and the help link will point to the key page.
