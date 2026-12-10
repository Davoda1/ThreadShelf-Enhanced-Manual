# Read and export conversations

The reader reconstructs a complete conversation around a search result or an archive entry. It keeps normalized user, reasoning, and assistant turns together with available model and time metadata. Rich presentation makes a saved answer easier to read while the underlying source remains available for copy and export.

![Conversation reader in the dark theme, using a synthetic example](/media/01-reader-dark.png)

## Open the complete thread

Select a search result to move from a matching passage to its conversation. **Jump to match** returns to the matched turn. The header identifies the collection, source, model when available, turn count, and word/character totals. Those totals describe the loaded conversation, not the number of visible blocks after filtering.

The reader normally uses stored normalized turns. For older collections without stored thread data, a source-file fallback may be required. Preserve source dependencies when upgrading or cleaning old archives; see [Backups and migration](/backup-migration/).

Search highlights appear in visible text while the message keeps its rich structure. **Copy matched turn** retrieves the underlying text. If display settings hide a matched JSON response, change its visibility to inspect the match.

## Visibility and formatting are separate

The reader's **User**, **Reasoning**, and **Response** controls govern visibility. Reasoning is initially collapsed; a compact reasoning row can be expanded individually. Opening a search hit inside reasoning makes that context available. Long turns have **Show more** and **Show less** controls.

Imported conversations with ThreadShelf-authored continuations can also expose a **Continuations** control. It distinguishes appended turns from the imported portion without rewriting the original export.

In **Settings → Server → Appearance and language**, independent full-rich-rendering switches control user prompts, thinking, and responses. Turning one off keeps basic Markdown, including emphasis, lists, links, code, and tables. Advanced math, diagrams, and rich widgets remain readable as source. These switches do not delete content or change which roles are present in an export.

Open **Settings → Server → Conversation display** for JSON and code preferences. **Hide intermediate JSON-only AI responses** is off by default. Enable it to hide an eligible complete JSON answer that precedes another assistant answer before the next user prompt. A final JSON answer or fenced example remains visible under this setting. The separate **Response visibility** setting controls all JSON-only answers. **Render JSON as code** gives visible JSON its own code block. These controls affect only the display.

## Supported rich content

| Content | Reading behavior |
| --- | --- |
| Markdown structure | Headings, quotations, lists, links, tables, and code retain their structure |
| Code | Syntax highlighting, Copy and optional Download preserve the code. Line wrapping and a line-number gutter are display settings |
| Mathematics | Supported expressions are typeset by bundled rendering code. [See a chart and typeset mathematics in one response](/media/05-chart-math-dark.png). |
| Mermaid | Supported diagram blocks render alongside conversation text |
| Charts and rich export content | Bar, line, area, pie, doughnut and scatter charts use supported saved values, labels and series. Inspect exact values by hovering or focusing a chart item. Use the arrow keys to move between items. Unknown formats retain source or labels |
| Citations | Supported citation markers become readable references; missing source metadata cannot be reconstructed |
| Images | Inline local companions and supported external image references follow the configured loading policy |

Rich tables keep headings and cells together within the available width. Scroll a wide table inside its message. Responsive columns reflow on narrow screens. Expand long messages with **Show more** to reach trailing cards, captions and text.

Saved ChatGPT source links, navigation lists and file-citation chips use available message metadata. Grok image, file, citation and artifact cards resolve saved IDs within their own turn. An archived request or task remains passive. Venice markers such as `^1^` appear as citation labels. A marker without a saved URL stays a label. Escaped text, code and protected mathematics retain their source.

Supported product rows preserve captions, original prices, sale prices and explicit image or link bindings when the export supplies them. Archived controls in recognized layouts can operate on local display state. Incoming data cannot grant permission to access the host or modify the archive.

![An imported workshop response with a stacked bar chart, its legend and Exact values control, two tray columns and a summary table](/media/workshop-inspection-chart-light.png)

The 1.5.0 reader includes 2,280 distinct icon shapes verified against their distributable sources. Several saved icon names can point to the same shape. The default reader displays the saved icon name when its shape is unavailable. An installation with a supported standalone export viewer or a recognized complete catalogue can build a separate reader with all 2,457 shapes, including supported light variants. [Set up the optional local icon client](/installation/#optional-complete-icon-catalogue).

An eligible standalone SVG code block has **Render** and **Code** views. A supported complete HTML document starts as code. Choose **Render** to open a sandboxed preview with restricted local controls. The preview blocks external requests and arbitrary archived scripts. Return to **Code** to inspect, copy or download the source. Safe inline HTML formatting in normal prose uses separate rules.

On first opening, eligible bounded messages keep their Markdown and saved widgets even if parsing is interrupted by a scheduling pause. Dense or unsupported content can still fall back to source. Rendering libraries are bundled with the application. Expensive presentation work is deferred where possible to keep navigation responsive. Export formats evolve, so a readable fallback is expected when an exporter emits a structure the renderer does not understand.

![Highlighted TypeScript code in a synthetic conversation](/media/03-code-dark.png)

![A Mermaid diagram displayed in the light conversation reader](/media/04-diagram-light.png)

A code block's **Copy** or **Download** operates on that block. A recognized fence language selects its filename extension and an unknown label uses `.txt`. The gutter is excluded. Automatically formatted JSON downloads use the displayed JSON and Mermaid downloads use the selected original or repaired diagram source. Use the turn's Copy control to obtain the whole original message.

## Images and cache behavior

External images default to **Click to load**. **Load automatically** is a separate appearance preference. Either action can contact the original image host through the server's validated image-loading path. An image existing in an old conversation does not guarantee that its remote URL still works.

Saved image and product carousels use the order and resource references from their own message. A neighboring response can reuse a label for a different image. A missing resource keeps its available caption or fallback in the card. Other cards and subsequent text remain reachable. A failed external request can also reflect an expired URL or the network available to the server.

![The gallery shows an unavailable first image with its Retry image control, a second card, and the note below both captions](/media/saved-gallery-retry.png)

At narrow widths, scroll across the gallery to reach the next card. The failed image keeps its caption and retry control. **Retry image** repeats the controlled request.

![At 390 pixels wide, the unavailable image keeps its caption and Retry image control above the following inspection note](/media/saved-gallery-retry-narrow.png)

For local media, retain the companion files and relative paths during import. A browser folder upload, suitable ZIP, or server-local folder can preserve supported image companions. Moving only the JSON file can break references that depend on other files.

The optional image cache stores disposable bytes separately from the archive. It has independent settings and per-collection clearing. Clearing cached image bytes does not clear conversations. If a remote image has expired and its cached copy is removed, the server may no longer be able to retrieve it. The cache is not a substitute for preserving original export media.

See [Import conversations](/imports/) for companion rules and [Privacy and security](/privacy-security/) for external-request boundaries.

## Copy and export precisely

| Action | Content included |
| --- | --- |
| Copy conversation | Text from all loaded turns with role labels |
| Copy matched turn | The source text of the search-matched turn |
| A turn's Copy control | That turn's underlying text |
| Export .md | A readable document with title, available metadata, role headings, dates, and turn text |
| Export .json | Title and identity information, normalized turns, export time, and available original conversation data |

The JSON output retains `raw` and `sourceIdentity` when supplied by the archive. It is a structured export, not a byte-for-byte restoration of the provider's original file. Markdown export preserves message indentation, blank lines and trailing spaces, including within code fences. Keep the original export and its attachments to retain the complete source.

**Hidden roles and collapsed content still participate in conversation-wide copy and export.** If the purpose is to share only a response, use that turn's copy control or review and edit the exported document. Source paths and original metadata may also appear in exports, so inspect them before public sharing.

An exported thread is not a complete server backup. It omits unrelated conversations, indexes, settings, model/runtime state, and other files. Follow the [backup guide](/backup-migration/) for recoverable installation copies.

## Continue or listen

Use the conversation's continuation controls after configuring an [AI provider](/ai-chat/). Imported turns remain distinguishable from newly authored turns. A collection being replaced can temporarily block changes while its published content stays readable.

When [speech](/speech/) is enabled, the speaker control can read a supported turn. Voice setup and access permissions are separate from rendering and visibility. Disabling speech hides its playback entry points; it does not remove the text.

## Appearance and language

The application has light and dark themes and interface catalogs for English, Hungarian, German, Japanese, French, and Russian. Changing the interface language translates controls, not stored conversations, model names, or identifiers. Browser-local preferences may differ between devices that connect to the same server.

This handbook has its own light/dark/system theme control. It affects the documentation only.

## Source references

- [Thread reader behavior and exports](https://github.com/Davoda1/ThreadShelf-Enhanced/blob/fdd3f9b1a6ee902e7d218981a2ef405ea5f21875/client/src/components/ThreadReader.tsx)
- [Markdown export builder](https://github.com/Davoda1/ThreadShelf-Enhanced/blob/fdd3f9b1a6ee902e7d218981a2ef405ea5f21875/client/src/utils.ts)
- [Appearance and language controls](https://github.com/Davoda1/ThreadShelf-Enhanced/blob/fdd3f9b1a6ee902e7d218981a2ef405ea5f21875/client/src/components/AppearanceSettings.tsx)
- [Rich rendering and preservation contract](https://github.com/Davoda1/ThreadShelf-Enhanced/blob/fdd3f9b1a6ee902e7d218981a2ef405ea5f21875/docs/ENHANCED_COMPATIBILITY.md)
- [Image cache implementation](https://github.com/Davoda1/ThreadShelf-Enhanced/blob/fdd3f9b1a6ee902e7d218981a2ef405ea5f21875/src/image-cache.ts)
