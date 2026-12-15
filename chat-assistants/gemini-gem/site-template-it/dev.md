# dev knowledge

Covers 7 topics: ref-sp-dev-coding-patterns, ref-sp-dev-playwright-cli, ref-sp-dev-projects-architecture, ref-spst-dev-code-conventions, ref-spst-dev-config-package, ref-spst-dev-main-package, ref-spst-dev-site-architecture.
---

# ref-sp-dev-coding-patterns

_When this applies: Language-neutral coding defaults: strict types at boundaries, intention-revealing names, early returns, side-effect-free imports, comments that explain why, safe CLIs, and focused tests. Use when writing, refactoring, or reviewing code in any language._

# Coding Patterns

Defaults that apply in any language. Folder layout and feature boundaries are
`ref-sp-dev-projects-architecture`; language specifics are `ref-sp-py-python`,
`ref-sp-js-javascript`, and `ref-sp-js-typescript`; a repo's exact paths and commands live in its
conventions skill (here, `ref-sp-dev-repo-conventions`). For a review, run the quick pass in
`./references/checklist.md`.

## Types and boundaries

- Type public APIs, exported helpers, and shared data structures. Use strict mode where the
  language has one.
- Make I/O edges explicit rather than relying on clever inference. Treat external input as
  untrusted until it is narrowed or validated; prefer type guards,
  validation helpers, and discriminated unions over unchecked casts.
- Avoid `any`, untyped containers, and stringly-typed state when the language offers better.

## Names and structure

- Name by business meaning or effect: `parseInvoiceCsv`, `loadUserProfile`, not `handleData`,
  `doThing`, `misc`, `helpers`.
- Split by responsibility before a unit gets hard to name. Prefer small focused functions.
- Prefer early returns over nesting. Keep conditions explicit, not encoded in side effects; name
  a business rule that drives a branch, in code or a short comment.

## Imports do no work

Importing a module only binds names. It must not open connections, read files or the environment,
call the network, run expensive work, or build stateful clients, pools, or singletons. If changing
import order changes behaviour, something works at import time.

- Use a factory, a lazy accessor, or injected dependencies instead of a ready-made module-level
  instance. Pure constants and frozen lookup data are fine.
- Wiring at an entry point (an app root, `main()`, provider setup) is expected; the rule is about
  *importing*, not construction ever happening at module scope.
- A module-scope exception is a documented decision with a stated reason, never an accident.
  Tests get more latitude, but still avoid import-order coupling.

## Comments

- Comment why: constraints, invariants, business context, rules that are external, legal,
  surprising, or easy to break in a refactor. Don't narrate what the code says.
- A comment's claim ("safe because X") is an assertion: check it against the code before writing it.

## CLIs

- Verb subcommands for multi-action tools; long flags with short aliases for the common ones;
  predictable pairs like `--from` / `--to`.
- Two dashes for full names, one dash for one-letter aliases: `--help` and `-h`, never `-help` or
  `--h`. One-letter flags may group (`-la`, `-gt out`). A letter that takes a value ends its group,
  with the value as the next argument: parsers read `-to` as `-t` with the value `o`, so refuse that.
- Safe defaults: default to the current directory when that is unsurprising, and make the riskiest
  behaviour opt-in.
- `--dry-run` for destructive or high-impact actions; `--help` with real examples.

## Tests

- Focused tests for non-trivial logic, error handling, and boundaries, including the branch most
  likely to break, not only the happy path.
- Readable enough to explain the intended behaviour; a few well-named fixtures or builders over
  large shared setup.

## Checklist

## Review Checklist

- Public interfaces are typed clearly and avoid ambiguous data shapes.
- Names explain purpose without depending on surrounding comments.
- Branching stays readable through early returns, small helpers, or named conditions.
- Importing a module has no side effects; work is deferred to factories, lazy accessors, or an explicit entry point.
- Comments explain constraints, tradeoffs, or surprising behavior rather than narrating syntax.
- Validation and tests cover risky inputs, unhappy paths, or mutation-heavy logic.

---

# ref-sp-dev-playwright-cli

_When this applies: Drive a real browser from the terminal with playwright-cli: click, fill, snapshot, inspect console and network, mock requests, record video or traces, run Playwright tests, collect live UI feedback. Use when testing or debugging a web page, or reading a JS-rendered page._

# Browser Automation with playwright-cli

`playwright-cli` drives a real, running browser from the terminal (navigate, click, fill, inspect the DOM, mock
requests, capture screenshots, video, and traces) without writing a throwaway Playwright script.
Also the way to read pages plain fetching can't (see below) and to ask the user for live UI
feedback through the annotation dashboard.

## Provenance

Forked from the `playwright-cli` Agent Skill bundled with `@playwright/cli@0.1.17`
(`microsoft/playwright-cli` on GitHub, distributed inside `playwright-core`), Apache-2.0 licensed.
This repo owns the packaging/integration of the skill into its own catalog; the command reference
below is upstream Playwright/Microsoft content, adapted only to this repo's skill conventions.

## Setup in this repo

`@playwright/cli` is a devDependency (see `package.json`); run the CLI via the `yarn playwright`
script or `node_modules/.bin/playwright-cli` directly. Requires Node >= 22 — use the repo's Node
toolchain (`nvm use 22` or `corepack enable` if `yarn`/`playwright-cli` are not on `PATH`).

## Reading pages that plain fetching cannot

Repo-owned guidance, not upstream. Escalate in this order and stop as soon as you have the content —
a browser costs far more than a fetch, so it is a step to reach for on evidence, not by default.

**1. Plain fetching first.** Cheapest, and it works for most sources.

**2. Read the failure before escalating.** The symptom tells you which problem you have:

| Symptom | Cause | What helps |
| --- | --- | --- |
| HTTP 403 on a page a browser shows fine | Bot protection keyed on more than the User-Agent | A real browser |
| HTTP 200 with an empty or near-empty body | Client-rendered app; the HTML is a shell | A real browser |
| A challenge page — titles like `Just a moment...`, or body text about verifying you are not a bot | Interstitial challenge | A browser will **not** help; change source |

**3. Escalate to a real browser** for the first two:

```bash
playwright-cli goto <url>
playwright-cli eval "() => document.body.innerText"
```

`eval` on `innerText` is usually better than a snapshot when you want prose rather than structure —
it returns the rendered text without the accessibility tree around it.

**4. When the browser is also challenged, change source rather than escalating further.** Do not try
to defeat the challenge. The same content is very often served from somewhere without the
protection, and that path is both cheaper and more stable:

- a documentation, datasheet, or asset subdomain, often serving the authoritative PDF
- the project's repository rather than its rendered docs site — `gh api repos/OWNER/REPO/contents/PATH --jq '.content' | base64 -d` returns file contents directly
- a structured API rather than a rendered page — for example a registry or package API that answers the question as JSON without downloading the artifact

*Illustrative:* a vendor's marketing site sat behind an interstitial that defeated the browser, while
the same specification as a PDF on their `datasheets.` subdomain fetched with plain `curl`. The
browser was the wrong escalation; a different host was the answer.

**5. When no other source exists, use collaborative mode.** Open the page in a headed browser so
the user can clear the challenge by hand, then continue in the same session:

```bash
playwright-cli open <url> --headed
```

Name the page and what blocks it, wait until the user says it is cleared, and never solve the
challenge yourself. The cleared session carries over to the following commands, so fetch everything
needed from that site before closing it.

**Record which sources needed which treatment** when the research will be revisited. The next agent
otherwise repeats the whole ladder from the top.

## Quick start

```bash
# open new browser
playwright-cli open
# navigate to a page
playwright-cli goto https://playwright.dev
# interact with the page using refs from the snapshot
playwright-cli click e15
playwright-cli type "page.click"
playwright-cli press Enter
# take a screenshot (rarely used, as snapshot is more common)
playwright-cli screenshot
# close the browser
playwright-cli close
```

## Commands

### Core

```bash
playwright-cli open
# open and navigate right away
playwright-cli open https://example.com/
playwright-cli goto https://playwright.dev
playwright-cli type "search query"
playwright-cli click e3
playwright-cli dblclick e7
# --submit presses Enter after filling the element
playwright-cli fill e5 "user@example.com"  --submit
playwright-cli drag e2 e8
# drop files or data onto an element (from outside the page)
playwright-cli drop e4 --path=./image.png
playwright-cli drop e4 --data="text/plain=hello world"
playwright-cli hover e4
playwright-cli select e9 "option-value"
playwright-cli upload ./document.pdf
playwright-cli check e12
playwright-cli uncheck e12
playwright-cli snapshot
# search the snapshot for text or a regexp, returns matching nodes with surrounding context
playwright-cli find "Sign in"
playwright-cli find --regex "Sign (in|up)"
# wrap the regexp in slashes to add flags, e.g. /i for case-insensitive
playwright-cli find --regex "/sign (in|up)/i"
playwright-cli eval "document.title"
playwright-cli eval "el => el.textContent" e5
# get element id, class, or any attribute not visible in the snapshot
playwright-cli eval "el => el.id" e5
playwright-cli eval "el => el.getAttribute('data-testid')" e5
playwright-cli dialog-accept
playwright-cli dialog-accept "confirmation text"
playwright-cli dialog-dismiss
playwright-cli resize 1920 1080
playwright-cli close
```

### Navigation

```bash
playwright-cli go-back
playwright-cli go-forward
playwright-cli reload
```

### Keyboard

```bash
playwright-cli press Enter
playwright-cli press ArrowDown
playwright-cli keydown Shift
playwright-cli keyup Shift
```

### Mouse

```bash
playwright-cli mousemove 150 300
playwright-cli mousedown
playwright-cli mousedown right
playwright-cli mouseup
playwright-cli mouseup right
playwright-cli mousewheel 0 100
```

### Save as

```bash
playwright-cli screenshot
playwright-cli screenshot e5
playwright-cli screenshot --filename=page.png
playwright-cli screenshot --hires
playwright-cli pdf --filename=page.pdf
```

### Tabs

```bash
playwright-cli tab-list
playwright-cli tab-new
playwright-cli tab-new https://example.com/page
playwright-cli tab-close
playwright-cli tab-close 2
playwright-cli tab-select 0
```

### Storage

```bash
playwright-cli state-save
playwright-cli state-save auth.json
playwright-cli state-load auth.json

# Cookies
playwright-cli cookie-list
playwright-cli cookie-list --domain=example.com
playwright-cli cookie-get session_id
playwright-cli cookie-set session_id abc123
playwright-cli cookie-set session_id abc123 --domain=example.com --httpOnly --secure
playwright-cli cookie-delete session_id
playwright-cli cookie-clear

# LocalStorage
playwright-cli localstorage-list
playwright-cli localstorage-get theme
playwright-cli localstorage-set theme dark
playwright-cli localstorage-delete theme
playwright-cli localstorage-clear

# SessionStorage
playwright-cli sessionstorage-list
playwright-cli sessionstorage-get step
playwright-cli sessionstorage-set step 3
playwright-cli sessionstorage-delete step
playwright-cli sessionstorage-clear
```

### Network

```bash
playwright-cli route "**/*.jpg" --status=404
playwright-cli route "https://api.example.com/**" --body='{"mock": true}'
playwright-cli route-list
playwright-cli unroute "**/*.jpg"
playwright-cli unroute
```

### DevTools

```bash
playwright-cli console
playwright-cli console warning
playwright-cli requests
playwright-cli request 5
playwright-cli run-code "async page => await page.context().grantPermissions(['geolocation'])"
playwright-cli run-code --filename=script.js
playwright-cli tracing-start
playwright-cli tracing-stop
playwright-cli video-start video.webm
playwright-cli video-chapter "Chapter Title" --description="Details" --duration=2000
playwright-cli video-stop

# annotate each subsequent action (click, type, ...) with a callout naming the action and highlighting the target
playwright-cli video-show-actions --duration=600 --position=top-right
playwright-cli video-hide-actions

# launch the dashboard for UI review / design feedback — user annotates the page, you receive the annotated screenshot, snapshot, and notes
playwright-cli show --annotate

# generate a Playwright locator for an element from its ref or selector
playwright-cli generate-locator e5 --raw

# show a persistent highlight overlay for an element, optionally with a custom style
playwright-cli highlight e5
playwright-cli highlight e5 --style="outline: 3px dashed red"
# hide a single element highlight, or all page highlights when no target is given
playwright-cli highlight e5 --hide
playwright-cli highlight --hide
```

## Raw output

The global `--raw` option strips page status, generated code, and snapshot sections from the output, returning only the result value. Use it to pipe command output into other tools. Commands that don't produce output return nothing.

```bash
playwright-cli --raw eval "JSON.stringify(performance.timing)" | jq '.loadEventEnd - .navigationStart'
playwright-cli --raw eval "JSON.stringify([...document.querySelectorAll('a')].map(a => a.href))" > links.json
playwright-cli --raw snapshot > before.yml
playwright-cli click e5
playwright-cli --raw snapshot > after.yml
diff before.yml after.yml
TOKEN=$(playwright-cli --raw cookie-get session_id)
playwright-cli --raw localstorage-get theme
```

For structured output wrapping every reply as JSON, pass --json
```bash
playwright-cli list --json
```

## Open parameters
```bash
# Use specific browser when creating session
playwright-cli open --browser=chrome
playwright-cli open --browser=firefox
playwright-cli open --browser=webkit
playwright-cli open --browser=msedge

# Emulate a generic mobile device (Pixel 10 for Chromium, iPhone 17 for WebKit).
# Prefer this when a mobile layout is acceptable: mobile pages are usually
# lighter, so snapshots are smaller and cheaper.
playwright-cli open --mobile
playwright-cli open --device="iPhone 15"

# Use persistent profile (by default profile is in-memory)
playwright-cli open --persistent
# Use persistent profile with custom directory
playwright-cli open --profile=/path/to/profile

# Connect to browser via Playwright Extension
playwright-cli attach --extension=chrome

# Connect to a running Chrome or Edge by channel name
playwright-cli attach --cdp=chrome
playwright-cli attach --cdp=msedge

# Connect to a running browser via CDP endpoint
playwright-cli attach --cdp=http://localhost:9222

# Start with config file
playwright-cli open --config=my-config.json

# Close the browser
playwright-cli close
# Detach from an attached browser (leaves the external browser running)
playwright-cli -s=msedge detach
# Delete user data for the default session
playwright-cli delete-data
```

## URLs with `&` on Windows

On Windows, `cmd.exe` and PowerShell treat `&` as a command separator, so URLs with multiple query parameters get truncated before `playwright-cli` runs. Escape `&` with `^&` in `cmd.exe`, or use `--%` in PowerShell:

```batch
playwright-cli goto "https://example.com/?a=1^&b=2"
```

```powershell
playwright-cli --% goto "https://example.com/?a=1&b=2"
```

## Snapshots

After each command, playwright-cli provides a snapshot of the current browser state.

```bash
> playwright-cli goto https://example.com
### Page
- Page URL: https://example.com/
- Page Title: Example Domain
### Snapshot
[Snapshot](.playwright-cli/page-2026-02-14T19-22-42-679Z.yml)
```

You can also take a snapshot on demand using `playwright-cli snapshot` command. All the options below can be combined as needed.

```bash
# default - save to a file with timestamp-based name
playwright-cli snapshot

# save to file, use when snapshot is a part of the workflow result
playwright-cli snapshot --filename=after-click.yaml

# snapshot an element instead of the whole page
playwright-cli snapshot "#main"

# limit snapshot depth for efficiency, take a partial snapshot afterwards
playwright-cli snapshot --depth=4
playwright-cli snapshot e34

# include each element's bounding box as [box=x,y,width,height]
playwright-cli snapshot --boxes

# search a large snapshot instead of capturing it all — returns matching nodes
# with 3 lines of context around each match (like grep -C)
playwright-cli find "Add to cart"
playwright-cli find --regex "\\$[0-9]+\\.[0-9]{2}"
```

## Targeting elements

By default, use refs from the snapshot to interact with page elements.

```bash
# get snapshot with refs
playwright-cli snapshot

# interact using a ref
playwright-cli click e15
```

You can also use css selectors or Playwright locators.

```bash
# css selector
playwright-cli click "#main > button.submit"

# role locator
playwright-cli click "getByRole('button', { name: 'Submit' })"

# test id
playwright-cli click "getByTestId('submit-button')"
```

## Browser Sessions

```bash
# create new browser session named "mysession" with persistent profile
playwright-cli -s=mysession open example.com --persistent
# same with manually specified profile directory (use when requested explicitly)
playwright-cli -s=mysession open example.com --profile=/path/to/profile
playwright-cli -s=mysession click e6
playwright-cli -s=mysession close  # stop a named browser
playwright-cli -s=mysession delete-data  # delete user data for persistent session

playwright-cli list
# Close all browsers
playwright-cli close-all
# Forcefully kill all browser processes
playwright-cli kill-all
```

## Example: Form submission

```bash
playwright-cli open https://example.com/form
playwright-cli snapshot

playwright-cli fill e1 "user@example.com"
playwright-cli fill e2 "password123"
playwright-cli click e3
playwright-cli snapshot
playwright-cli close
```

## Example: Multi-tab workflow

```bash
playwright-cli open https://example.com
playwright-cli tab-new https://example.com/other
playwright-cli tab-list
playwright-cli tab-select 0
playwright-cli snapshot
playwright-cli close
```

## Example: Debugging with DevTools

```bash
playwright-cli open https://example.com
playwright-cli click e4
playwright-cli fill e7 "test"
playwright-cli console
playwright-cli requests
playwright-cli close
```

```bash
playwright-cli open https://example.com
playwright-cli tracing-start
playwright-cli click e4
playwright-cli fill e7 "test"
playwright-cli tracing-stop
playwright-cli close
```

## Example: Interactive session

Ask the user for UI review or design feedback. The user draws boxes on the live page and types comments; you receive the annotated screenshot, the snapshot of the marked region, and the user's notes. Use this whenever the user asks for "UI review", "design feedback", or to "ask the user what they think / want / mean":

```bash
playwright-cli open https://example.com
playwright-cli show --annotate
```

## Specific tasks

* **Running and Debugging Playwright tests** [references/playwright-tests.md](./references/playwright-tests.md)
* **Request mocking** [references/request-mocking.md](./references/request-mocking.md)
* **Running Playwright code** [references/running-code.md](./references/running-code.md)
* **Browser session management** [references/session-management.md](./references/session-management.md)
* **Storage state (cookies, localStorage)** [references/storage-state.md](./references/storage-state.md)
* **Test generation (plan / generate / heal)** [references/test-generation.md](./references/test-generation.md)
* **Tracing** [references/tracing.md](./references/tracing.md)
* **Video recording** [references/video-recording.md](./references/video-recording.md)
* **Inspecting element attributes** [references/element-attributes.md](./references/element-attributes.md)

## Element attributes

## Inspecting Element Attributes

When the snapshot doesn't show an element's `id`, `class`, `data-*` attributes, or other DOM properties, use `eval` to inspect them.

### Examples

```bash
playwright-cli snapshot
## snapshot shows a button as e7 but doesn't reveal its id or data attributes

## get the element's id
playwright-cli eval "el => el.id" e7

## get all CSS classes
playwright-cli eval "el => el.className" e7

## get a specific attribute
playwright-cli eval "el => el.getAttribute('data-testid')" e7
playwright-cli eval "el => el.getAttribute('aria-label')" e7

## get a computed style property
playwright-cli eval "el => getComputedStyle(el).display" e7
```

## Playwright tests

## Running Playwright Tests

To run Playwright tests, use the `npx playwright test` command, or a package manager script. To avoid opening the interactive html report, use `PLAYWRIGHT_HTML_OPEN=never` environment variable.

```bash
## Run all tests
PLAYWRIGHT_HTML_OPEN=never npx playwright test

## Run all tests through a custom npm script
PLAYWRIGHT_HTML_OPEN=never npm run special-test-command
```

## Debugging Playwright Tests

To debug a failing Playwright test, run it with `--debug=cli` option. This command will pause the test at the start and print the debugging instructions.

**IMPORTANT**: run the command in the background and check the output until "Debugging Instructions" is printed. Make sure to stop the command after you have finished.

Once instructions containing a session name are printed, use `playwright-cli` to attach the session and explore the page.

```bash
## Run the test
PLAYWRIGHT_HTML_OPEN=never npx playwright test --debug=cli
## ...
## ... debugging instructions for "tw-abcdef" session ...
## ...

## Attach to the test
playwright-cli attach tw-abcdef
```

Keep the test running in the background while you explore and look for a fix.
The test is paused at the start, so you should step over or pause at a particular location
where the problem is most likely to be.

Every action you perform with `playwright-cli` generates corresponding Playwright TypeScript code.
This code appears in the output and can be copied directly into the test. Most of the time, a specific locator or an expectation should be updated, but it could also be a bug in the app. Use your judgement.

After fixing the test, stop the background test run. Rerun to check that test passes.

## Request mocking

## Request Mocking

Intercept, mock, modify, and block network requests.

### CLI Route Commands

```bash
## Mock with custom status
playwright-cli route "**/*.jpg" --status=404

## Mock with JSON body
playwright-cli route "**/api/users" --body='[{"id":1,"name":"Alice"}]' --content-type=application/json

## Mock with custom headers
playwright-cli route "**/api/data" --body='{"ok":true}' --header="X-Custom: value"

## Remove headers from requests
playwright-cli route "**/*" --remove-header=cookie,authorization

## List active routes
playwright-cli route-list

## Remove a route or all routes
playwright-cli unroute "**/*.jpg"
playwright-cli unroute
```

### URL Patterns

```
**/api/users           - Exact path match
**/api/*/details       - Wildcard in path
**/*.{png,jpg,jpeg}    - Match file extensions
**/search?q=*          - Match query parameters
```

### Advanced Mocking with run-code

For conditional responses, request body inspection, response modification, or delays:

#### Conditional Response Based on Request

```bash
playwright-cli run-code "async page => {
  await page.route('**/api/login', route => {
    const body = route.request().postDataJSON();
    if (body.username === 'admin') {
      route.fulfill({ body: JSON.stringify({ token: 'mock-token' }) });
    } else {
      route.fulfill({ status: 401, body: JSON.stringify({ error: 'Invalid' }) });
    }
  });
}"
```

#### Modify Real Response

```bash
playwright-cli run-code "async page => {
  await page.route('**/api/user', async route => {
    const response = await route.fetch();
    const json = await response.json();
    json.isPremium = true;
    await route.fulfill({ response, json });
  });
}"
```

#### Simulate Network Failures

```bash
playwright-cli run-code "async page => {
  await page.route('**/api/offline', route => route.abort('internetdisconnected'));
}"
## Options: connectionrefused, timedout, connectionreset, internetdisconnected
```

#### Delayed Response

```bash
playwright-cli run-code "async page => {
  await page.route('**/api/slow', async route => {
    await new Promise(r => setTimeout(r, 3000));
    route.fulfill({ body: JSON.stringify({ data: 'loaded' }) });
  });
}"
```

## Running code

## Running Custom Playwright Code

Use `run-code` to execute arbitrary Playwright code for advanced scenarios not covered by CLI commands.

### Syntax

```bash
playwright-cli run-code "async page => {
  // Your Playwright code here
  // Access page.context() for browser context operations
}"
```

You can also load the function from a file:

```bash
playwright-cli run-code --filename=./my-script.js
```


The code must be a single function expression, it is wrapped in `(...)` and evaluated.
import/export/require syntax is not supported.

### Geolocation

```bash
## Grant geolocation permission and set location
playwright-cli run-code "async page => {
  await page.context().grantPermissions(['geolocation']);
  await page.context().setGeolocation({ latitude: 37.7749, longitude: -122.4194 });
}"

## Set location to London
playwright-cli run-code "async page => {
  await page.context().grantPermissions(['geolocation']);
  await page.context().setGeolocation({ latitude: 51.5074, longitude: -0.1278 });
}"

## Clear geolocation override
playwright-cli run-code "async page => {
  await page.context().clearPermissions();
}"
```

### Permissions

```bash
## Grant multiple permissions
playwright-cli run-code "async page => {
  await page.context().grantPermissions([
    'geolocation',
    'notifications',
    'camera',
    'microphone'
  ]);
}"

## Grant permissions for specific origin
playwright-cli run-code "async page => {
  await page.context().grantPermissions(['clipboard-read'], {
    origin: 'https://example.com'
  });
}"
```

### Media Emulation

```bash
## Emulate dark color scheme
playwright-cli run-code "async page => {
  await page.emulateMedia({ colorScheme: 'dark' });
}"

## Emulate light color scheme
playwright-cli run-code "async page => {
  await page.emulateMedia({ colorScheme: 'light' });
}"

## Emulate reduced motion
playwright-cli run-code "async page => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
}"

## Emulate print media
playwright-cli run-code "async page => {
  await page.emulateMedia({ media: 'print' });
}"
```

### Wait Strategies

```bash
## Wait for network idle
playwright-cli run-code "async page => {
  await page.waitForLoadState('networkidle');
}"

## Wait for specific element
playwright-cli run-code "async page => {
  await page.locator('.loading').waitFor({ state: 'hidden' });
}"

## Wait for function to return true
playwright-cli run-code "async page => {
  await page.waitForFunction(() => window.appReady === true);
}"

## Wait with timeout
playwright-cli run-code "async page => {
  await page.locator('.result').waitFor({ timeout: 10000 });
}"
```

### Frames and Iframes

```bash
## Work with iframe
playwright-cli run-code "async page => {
  const frame = page.locator('iframe#my-iframe').contentFrame();
  await frame.locator('button').click();
}"

## Get all frames
playwright-cli run-code "async page => {
  const frames = page.frames();
  return frames.map(f => f.url());
}"
```

### File Downloads

```bash
## Handle file download
playwright-cli run-code "async page => {
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download' }).click();
  const download = await downloadPromise;
  await download.saveAs('./downloaded-file.pdf');
  return download.suggestedFilename();
}"
```

### Clipboard

```bash
## Read clipboard (requires permission)
playwright-cli run-code "async page => {
  await page.context().grantPermissions(['clipboard-read']);
  return await page.evaluate(() => navigator.clipboard.readText());
}"

## Write to clipboard
playwright-cli run-code "async page => {
  await page.evaluate(text => navigator.clipboard.writeText(text), 'Hello clipboard!');
}"
```

### Page Information

```bash
## Get page title
playwright-cli run-code "async page => {
  return await page.title();
}"

## Get current URL
playwright-cli run-code "async page => {
  return page.url();
}"

## Get page content
playwright-cli run-code "async page => {
  return await page.content();
}"

## Get viewport size
playwright-cli run-code "async page => {
  return page.viewportSize();
}"
```

### JavaScript Execution

```bash
## Execute JavaScript and return result
playwright-cli run-code "async page => {
  return await page.evaluate(() => {
    return {
      userAgent: navigator.userAgent,
      language: navigator.language,
      cookiesEnabled: navigator.cookieEnabled
    };
  });
}"

## Pass arguments to evaluate
playwright-cli run-code "async page => {
  const multiplier = 5;
  return await page.evaluate(m => document.querySelectorAll('li').length * m, multiplier);
}"
```

### Error Handling

```bash
## Try-catch in run-code
playwright-cli run-code "async page => {
  try {
    await page.getByRole('button', { name: 'Submit' }).click({ timeout: 1000 });
    return 'clicked';
  } catch (e) {
    return 'element not found';
  }
}"
```

### Complex Workflows

```bash
## Login and save state
playwright-cli run-code "async page => {
  await page.goto('https://example.com/login');
  await page.getByRole('textbox', { name: 'Email' }).fill('user@example.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('secret');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL('**/dashboard');
  await page.context().storageState({ path: 'auth.json' });
  return 'Login successful';
}"

## Scrape data from multiple pages
playwright-cli run-code "async page => {
  const results = [];
  for (let i = 1; i <= 3; i++) {
    await page.goto(\`https://example.com/page/\${i}\`);
    const items = await page.locator('.item').allTextContents();
    results.push(...items);
  }
  return results;
}"
```

## Session management

## Browser Session Management

Run multiple isolated browser sessions concurrently with state persistence.

### Named Browser Sessions

Use `-s` flag to isolate browser contexts:

```bash
## Browser 1: Authentication flow
playwright-cli -s=auth open https://app.example.com/login

## Browser 2: Public browsing (separate cookies, storage)
playwright-cli -s=public open https://example.com

## Commands are isolated by browser session
playwright-cli -s=auth fill e1 "user@example.com"
playwright-cli -s=public snapshot
```

### Browser Session Isolation Properties

Each browser session has independent:
- Cookies
- LocalStorage / SessionStorage
- IndexedDB
- Cache
- Browsing history
- Open tabs

### Browser Session Commands

```bash
## List all browser sessions
playwright-cli list

## Stop a browser session (close the browser)
playwright-cli close                # stop the default browser
playwright-cli -s=mysession close   # stop a named browser

## Stop all browser sessions
playwright-cli close-all

## Forcefully kill all daemon processes (for stale/zombie processes)
playwright-cli kill-all

## Delete browser session user data (profile directory)
playwright-cli delete-data                # delete default browser data
playwright-cli -s=mysession delete-data   # delete named browser data
```

### Environment Variable

Set a default browser session name via environment variable:

```bash
export PLAYWRIGHT_CLI_SESSION="mysession"
playwright-cli open example.com  # Uses "mysession" automatically
```

### Common Patterns

#### Concurrent Scraping

```bash
#!/bin/bash
## Scrape multiple sites concurrently

## Start all browsers
playwright-cli -s=site1 open https://site1.com &
playwright-cli -s=site2 open https://site2.com &
playwright-cli -s=site3 open https://site3.com &
wait

## Take snapshots from each
playwright-cli -s=site1 snapshot
playwright-cli -s=site2 snapshot
playwright-cli -s=site3 snapshot

## Cleanup
playwright-cli close-all
```

#### A/B Testing Sessions

```bash
## Test different user experiences
playwright-cli -s=variant-a open "https://app.com?variant=a"
playwright-cli -s=variant-b open "https://app.com?variant=b"

## Compare
playwright-cli -s=variant-a screenshot
playwright-cli -s=variant-b screenshot
```

#### Persistent Profile

By default, browser profile is kept in memory only. Use `--persistent` flag on `open` to persist the browser profile to disk:

```bash
## Use persistent profile (auto-generated location)
playwright-cli open https://example.com --persistent

## Use persistent profile with custom directory
playwright-cli open https://example.com --profile=/path/to/profile
```

### Attaching to a Running Browser

Use `attach` to connect to a browser that is already running, instead of launching a new one.

#### Attach by channel name

Connect to a running Chrome or Edge instance by its channel name. The browser must have remote debugging enabled — navigate to `chrome://inspect/#remote-debugging` in the target browser and check "Allow remote debugging for this browser instance".

```bash
## Attach to Chrome
playwright-cli attach --cdp=chrome

## Attach to Chrome Canary
playwright-cli attach --cdp=chrome-canary

## Attach to Microsoft Edge
playwright-cli attach --cdp=msedge

## Attach to Edge Dev
playwright-cli attach --cdp=msedge-dev
```

Supported channels: `chrome`, `chrome-beta`, `chrome-dev`, `chrome-canary`, `msedge`, `msedge-beta`, `msedge-dev`, `msedge-canary`.

When `--session` is not provided, the session is named after the channel (e.g. `--cdp=msedge` creates a session called `msedge`), so parallel attaches to Chrome and Edge don't collide on `default`. Pass `--session=<name>` to override.

#### Attach via CDP endpoint

Connect to a browser that exposes a Chrome DevTools Protocol endpoint:

```bash
playwright-cli attach --cdp=http://localhost:9222
```

#### Attach via browser extension

Connect to a browser with the Playwright extension installed:

```bash
playwright-cli attach --extension
```

#### Detach

Tear down an attached session without affecting the external browser:

```bash
## Detach the default attached session
playwright-cli detach

## Detach a specific attached session
playwright-cli -s=msedge detach
```

`detach` only works on sessions created via `attach`. For sessions created via `open`, use `close`.

### Default Browser Session

When `-s` is omitted, commands use the default browser session:

```bash
## These use the same default browser session
playwright-cli open https://example.com
playwright-cli snapshot
playwright-cli close  # Stops default browser
```

### Browser Session Configuration

Configure a browser session with specific settings when opening:

```bash
## Open with config file
playwright-cli open https://example.com --config=.playwright/my-cli.json

## Open with specific browser
playwright-cli open https://example.com --browser=firefox

## Open in headed mode
playwright-cli open https://example.com --headed

## Open with persistent profile
playwright-cli open https://example.com --persistent
```

### Best Practices

#### 1. Name Browser Sessions Semantically

```bash
## GOOD: Clear purpose
playwright-cli -s=github-auth open https://github.com
playwright-cli -s=docs-scrape open https://docs.example.com

## AVOID: Generic names
playwright-cli -s=s1 open https://github.com
```

#### 2. Always Clean Up

```bash
## Stop browsers when done
playwright-cli -s=auth close
playwright-cli -s=scrape close

## Or stop all at once
playwright-cli close-all

## If browsers become unresponsive or zombie processes remain
playwright-cli kill-all
```

#### 3. Delete Stale Browser Data

```bash
## Remove old browser data to free disk space
playwright-cli -s=oldsession delete-data
```

## Storage state

## Storage Management

Manage cookies, localStorage, sessionStorage, and browser storage state.

### Storage State

Save and restore complete browser state including cookies and storage.

#### Save Storage State

```bash
## Save to auto-generated filename (storage-state-{timestamp}.json)
playwright-cli state-save

## Save to specific filename
playwright-cli state-save my-auth-state.json
```

#### Restore Storage State

```bash
## Load storage state from file
playwright-cli state-load my-auth-state.json

## Reload page to apply cookies
playwright-cli open https://example.com
```

#### Storage State File Format

The saved file contains:

```json
{
  "cookies": [
    {
      "name": "session_id",
      "value": "abc123",
      "domain": "example.com",
      "path": "/",
      "expires": 1893456000,
      "httpOnly": true,
      "secure": true,
      "sameSite": "Lax"
    }
  ],
  "origins": [
    {
      "origin": "https://example.com",
      "localStorage": [
        { "name": "theme", "value": "dark" },
        { "name": "user_id", "value": "12345" }
      ]
    }
  ]
}
```

### Cookies

#### List All Cookies

```bash
playwright-cli cookie-list
```

#### Filter Cookies by Domain

```bash
playwright-cli cookie-list --domain=example.com
```

#### Filter Cookies by Path

```bash
playwright-cli cookie-list --path=/api
```

#### Get Specific Cookie

```bash
playwright-cli cookie-get session_id
```

#### Set a Cookie

```bash
## Basic cookie
playwright-cli cookie-set session abc123

## Cookie with options
playwright-cli cookie-set session abc123 --domain=example.com --path=/ --httpOnly --secure --sameSite=Lax

## Cookie with expiration (Unix timestamp)
playwright-cli cookie-set remember_me token123 --expires=1893456000
```

#### Delete a Cookie

```bash
playwright-cli cookie-delete session_id
```

#### Clear All Cookies

```bash
playwright-cli cookie-clear
```

#### Advanced: Multiple Cookies or Custom Options

For complex scenarios like adding multiple cookies at once, use `run-code`:

```bash
playwright-cli run-code "async page => {
  await page.context().addCookies([
    { name: 'session_id', value: 'sess_abc123', domain: 'example.com', path: '/', httpOnly: true },
    { name: 'preferences', value: JSON.stringify({ theme: 'dark' }), domain: 'example.com', path: '/' }
  ]);
}"
```

### Local Storage

#### List All localStorage Items

```bash
playwright-cli localstorage-list
```

#### Get Single Value

```bash
playwright-cli localstorage-get token
```

#### Set Value

```bash
playwright-cli localstorage-set theme dark
```

#### Set JSON Value

```bash
playwright-cli localstorage-set user_settings '{"theme":"dark","language":"en"}'
```

#### Delete Single Item

```bash
playwright-cli localstorage-delete token
```

#### Clear All localStorage

```bash
playwright-cli localstorage-clear
```

#### Advanced: Multiple Operations

For complex scenarios like setting multiple values at once, use `run-code`:

```bash
playwright-cli run-code "async page => {
  await page.evaluate(() => {
    localStorage.setItem('token', 'jwt_abc123');
    localStorage.setItem('user_id', '12345');
    localStorage.setItem('expires_at', Date.now() + 3600000);
  });
}"
```

### Session Storage

#### List All sessionStorage Items

```bash
playwright-cli sessionstorage-list
```

#### Get Single Value

```bash
playwright-cli sessionstorage-get form_data
```

#### Set Value

```bash
playwright-cli sessionstorage-set step 3
```

#### Delete Single Item

```bash
playwright-cli sessionstorage-delete step
```

#### Clear sessionStorage

```bash
playwright-cli sessionstorage-clear
```

### IndexedDB

#### List Databases

```bash
playwright-cli run-code "async page => {
  return await page.evaluate(async () => {
    const databases = await indexedDB.databases();
    return databases;
  });
}"
```

#### Delete Database

```bash
playwright-cli run-code "async page => {
  await page.evaluate(() => {
    indexedDB.deleteDatabase('myDatabase');
  });
}"
```

### Common Patterns

#### Authentication State Reuse

```bash
## Step 1: Login and save state
playwright-cli open https://app.example.com/login
playwright-cli snapshot
playwright-cli fill e1 "user@example.com"
playwright-cli fill e2 "password123"
playwright-cli click e3

## Save the authenticated state
playwright-cli state-save auth.json

## Step 2: Later, restore state and skip login
playwright-cli state-load auth.json
playwright-cli open https://app.example.com/dashboard
## Already logged in!
```

#### Save and Restore Roundtrip

```bash
## Set up authentication state
playwright-cli open https://example.com
playwright-cli eval "() => { document.cookie = 'session=abc123'; localStorage.setItem('user', 'john'); }"

## Save state to file
playwright-cli state-save my-session.json

## ... later, in a new session ...

## Restore state
playwright-cli state-load my-session.json
playwright-cli open https://example.com
## Cookies and localStorage are restored!
```

### Security Notes

- Never commit storage state files containing auth tokens
- Add `*.auth-state.json` to `.gitignore`
- Delete state files after automation completes
- Use environment variables for sensitive data
- By default, sessions run in-memory mode which is safer for sensitive operations

## Test generation

## Test generation (plan → generate → heal)

End-to-end workflow for authoring and maintaining Playwright tests with `playwright-cli`. Every `playwright-cli` action emits the equivalent Playwright TypeScript, and that generated code is the raw material for every test. The sections below can be used independently:

- **How generation works** — the core mechanic everything else relies on: actions become TypeScript, plus how to add assertions.
- **Plan** — explore the app, produce a spec file describing what to test.
- **Generate** — turn a spec into Playwright test files. Update the spec if it's vague or stale.
- **Heal** — diagnose failing tests, fix the code, reconcile the spec with reality.

Plan / generate / heal lean on the same mechanic: run `npx playwright test --debug=cli` in the background, then `playwright-cli attach tw-XXXX` to drive the paused page interactively. See [playwright-tests.md](playwright-tests.md) for the debug/attach mechanics.

---

### 0. How generation works

Every action you perform with `playwright-cli` generates corresponding Playwright TypeScript code. This code appears in the output and can be copied directly into your test files.

```bash
## Start a session
playwright-cli open https://example.com/login

## Take a snapshot to see elements
playwright-cli snapshot
## Output shows: e1 [textbox "Email"], e2 [textbox "Password"], e3 [button "Sign In"]

## Fill form fields - generates code automatically
playwright-cli fill e1 "user@example.com"
## Ran Playwright code:
## await page.getByRole('textbox', { name: 'Email' }).fill('user@example.com');

playwright-cli fill e2 "password123"
## Ran Playwright code:
## await page.getByRole('textbox', { name: 'Password' }).fill('password123');

playwright-cli click e3
## Ran Playwright code:
## await page.getByRole('button', { name: 'Sign In' }).click();
```

#### Building a test file

Collect the generated code into a Playwright test:

```typescript
import { test, expect } from '@playwright/test';

test('login flow', async ({ page }) => {
  // Generated code from playwright-cli session:
  await page.goto('https://example.com/login');
  await page.getByRole('textbox', { name: 'Email' }).fill('user@example.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByRole('button', { name: 'Sign In' }).click();

  // Add assertions
  await expect(page).toHaveURL(/.*dashboard/);
});
```

#### Use semantic locators

The generated code uses role-based locators when possible, which are more resilient:

```typescript
// Generated (good - semantic)
await page.getByRole('button', { name: 'Submit' }).click();

// Avoid (fragile - CSS selectors)
await page.locator('#submit-btn').click();
```

#### Explore before recording

Take snapshots to understand the page structure before recording actions:

```bash
playwright-cli open https://example.com
playwright-cli snapshot
## Review the element structure
playwright-cli click e5
```

#### Add assertions manually

Generated code captures actions but not assertions. Add expectations in your test using one of the recommended matchers:

- `toBeVisible()` — element is rendered and visible
- `toHaveText(text)` — element text content matches
- `toHaveValue(value) / toBeEmpty()` — input/select value matches
- `toBeChecked() / toBeUnchecked()` — checkbox state matches
- `toMatchAriaSnapshot(snapshot)` — page (or locator) matches a partial accessibility snapshot

Use `playwright-cli generate-locator <target>` to produce the locator expression for the assertion, and the snapshot/eval commands to capture the expected value.

When asserting text content, make sure that generated locator does not contain text from the element itself. `getByTestId()` or `getByLabel()` usually work well with asserting text. When locator is text-based, prefer `toBeVisible()` instead.

Snapshot to be matched does not have to contain all the information - only capture what's necessary for the assertion. You can use regular expressions for unstable values.

```bash
## Get a stable locator for an element ref to use in the assertion
playwright-cli --raw generate-locator e5
## getByRole('button', { name: 'Submit' })

## Capture expected text content for toHaveText
playwright-cli --raw eval "el => el.textContent" e5

## Capture expected input value for toHaveValue/toBeEmpty
playwright-cli --raw eval "el => el.value" e5

## Capture expected aria snapshot for toMatchAriaSnapshot/toBeChecked
## (whole page, or use a ref to scope to a region)
playwright-cli --raw snapshot
playwright-cli --raw snapshot e5
```

```typescript
// Generated action
await page.getByRole('button', { name: 'Submit' }).click();

// Manual assertions using the outputs above:
await expect(page.getByRole('alert', { name: 'Success' })).toBeVisible();
await expect(page.getByTestId('main-header')).toHaveText('Welcome, user');
await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('user@example.com');
await expect(page.getByRole('checkbox', { name: 'Enable notifications' })).toBeChecked();

// toMatchAriaSnapshot on the whole page, finds a matching region
await expect(page).toMatchAriaSnapshot(`
  - heading "Welcome, user"
  - link /\\d+ new messages?/
  - button "Sign out"
`);

// toMatchAriaSnapshot scoped to a region
await expect(page.getByRole('navigation')).toMatchAriaSnapshot(`
  - link "Home"
  - link /\\d+ new messages?/
  - link "Profile"
`);
```

---

### 1. Planning

Goal: produce a spec file (e.g. `specs/<feature>.plan.md`) that enumerates the scenarios to test. **Always** write the spec to a file.

#### 1.1 Prerequisite: workspace

Check the workspace has Playwright installed before anything else:

```bash
## Either of these confirms a workspace:
test -f playwright.config.ts || test -f playwright.config.js
npx --no-install playwright --version
```

If there is no Playwright install, bootstrap one and let the user pick the defaults:

```bash
npm init playwright@latest
```

#### 1.2 Prerequisite: seed test

A **seed test** is a minimal test that lands the page in the state every scenario starts from: navigation to the app, any required login, feature flags, etc. Scenarios assume a fresh start *after* the seed. `--debug=cli` pauses *inside* this test, so the seed is where every planning and generation session begins.

Minimum viable seed:

```ts
// tests/seed.spec.ts
import { test } from '@playwright/test';

test('seed', async ({ page }) => {
  await page.goto('https://example.com/');
});
```

Preferred — push navigation into a fixture so scenario tests reuse it:

```ts
// tests/fixtures.ts
import { test as baseTest } from '@playwright/test';
export { expect } from '@playwright/test';

export const test = baseTest.extend({
  page: async ({ page }, use) => {
    await page.goto('https://example.com/');
    await use(page);
  },
});
```

```ts
// tests/seed.spec.ts
import { test } from './fixtures';

test('seed', async ({ page }) => {
  // Fixture already navigates. This empty body tells agents where to start.
});
```

If no seed exists, create one that at least navigates to the app.

#### 1.3 Explore the app

Launch the app via the seed in the background and attach:

```bash
PLAYWRIGHT_HTML_OPEN=never npx playwright test tests/seed.spec.ts --debug=cli
## wait for "Debugging Instructions" and the session name tw-XXXX
playwright-cli attach tw-XXXX
```

Resume so the seed runs, then probe the app:

```bash
playwright-cli resume                   # resume so that seed test runs fully
playwright-cli snapshot                 # inventory of interactive elements
playwright-cli click e5                 # follow a flow
playwright-cli eval "location.href"     # read URL / state
playwright-cli show --annotate          # ask the user to point at something
```

Map out:

- Interactive surfaces (forms, buttons, lists, filters, modals).
- Primary user journeys end-to-end.
- Edge cases: empty states, validation errors, very long input, boundary values.
- Persistence: reload, local/session storage, URL fragments.
- Navigation: which controls change the URL, back/forward behaviour.

**Important**: Do not just open the app url with playwright-cli, always go through the test to capture any custom setup done there.
**Important**: Stop the background test when done exploring.

#### 1.4 Write the spec file

Save under `specs/<feature>.plan.md`. Use this structure:

```markdown
## <Feature> Test Plan

### Application Overview

<One paragraph describing what the feature does and why it matters.>

### Test Scenarios

#### 1. <Group Name>

**Seed:** `tests/seed.spec.ts`

##### 1.1. <kebab-case-scenario-name>

**File:** `tests/<group>/<kebab-case-scenario-name>.spec.ts`

**Steps:**
  1. <Concrete user step>
    - expect: <observable outcome>
    - expect: <another observable outcome>
  2. <Next step>
    - expect: <outcome>

##### 1.2. <next-scenario>
...

#### 2. <Next Group>

**Seed:** `tests/seed.spec.ts`
...
```

Guidelines:

- Each scenario is independent and starts from the seed's fresh state — never chain scenarios.
- Scenario names are kebab-case and match the test file name (`should-add-single-todo` → `should-add-single-todo.spec.ts`).
- Cover happy path, edge cases, validation, negative flows, persistence.
- Write steps at the user level ("Type 'Buy milk' into the input"), not the API level ("call `fill`").
- Put observable outcomes in `- expect:` bullets; each becomes an assertion during generation.

---

### 2. Generate

Goal: take a spec file and produce Playwright test files. Optionally update the spec if it has drifted.

#### 2.1 Inputs

- **Spec file**, e.g. `specs/basic-operations.plan.md`.
- **Target**: either a single scenario (e.g. `1.2`), a whole group (`1`), or all.
- **Seed file**, read from the `**Seed:**` line of the scenario's group.

#### 2.2 Generate one scenario

For each target scenario, in sequence (never in parallel — scenarios share the seed session):

```bash
PLAYWRIGHT_HTML_OPEN=never npx playwright test <seed-file> --debug=cli   # background
playwright-cli attach tw-XXXX
## resume
```

**Do not** just open the app url with playwright-cli, always go through the test to capture any custom setup done there.

Walk the scenario's `Steps:` one by one with `playwright-cli`, treating the spec as the plan and the live app as the source of truth. If a step is vague ("click the button" — which button?), references an element that no longer exists, or contradicts the app's actual behaviour, use your judgement: update the spec to match what the app really does, then keep going. Editing the spec mid-generation is expected.

Every action prints the equivalent Playwright TypeScript (see [How generation works](#0-how-generation-works)):

```bash
playwright-cli snapshot                         # find refs
playwright-cli fill e3 "John Doe"               # -> page.getByRole('textbox', {...}).fill(...)
playwright-cli press Enter
playwright-cli click e7
```

For each `- expect:` bullet, add an explicit assertion. See [How generation works](#0-how-generation-works) for details.

Collect the generated code and write the test file at the path given in the spec:

```ts
// spec: specs/basic-operations.plan.md
// seed: tests/seed.spec.ts
import { test, expect } from './fixtures';   // or '@playwright/test' if no fixtures file

test.describe('Signing in and out', () => {
  test('should sign in', async ({ page }) => {
    // 1. Navigate to the application
    // (handled by the seed fixture)

    // 2. Type 'John Doe' into the username field
    await page.getByRole('textbox', { name: 'username' }).fill('John Doe');

    // 3. Type password
    await page.getByRole('textbox', { name: 'password' }).fill('TestPassword');

    // 4. Press Enter to submit
    await page.getByRole('textbox', { name: 'password' }).press('Enter');

    await expect(page.getByRole('heading')).toContainText('Welcome, John Doe!');
  });
});
```

Rules:

- **One test per file.** File path, describe name, and test name come verbatim from the spec (minus the ordinal).
- Prefix each numbered step with a `// N. <step text>` comment before its actions.
- Use the describe group name verbatim from the spec (no `1.` ordinal).
- Import from `./fixtures` if the project has one; otherwise `@playwright/test`.
- **Important**: close the CLI session and stop the background test before moving to the next scenario.

#### 2.3 Generate multiple scenarios

Loop 2.2 over the targeted scenarios one at a time, restarting the seed between each so every test starts from a clean page. This is safe to parallelise due to unique generated session names - just make sure each test run is stopped.

#### 2.4 Run generated tests

After generation, run the new tests once:

```bash
PLAYWRIGHT_HTML_OPEN=never npx playwright test tests/<group>/<scenario>.spec.ts
```

Any failure goes to Section 3.

---

### 3. Heal

Goal: fix failing tests, and update the spec if the app's intended behaviour changed.

#### 3.1 Find failing tests

```bash
PLAYWRIGHT_HTML_OPEN=never npx playwright test
```

Record the list of failing `<file>:<line>` entries and process them one at a time. Do not attempt parallel fixes — shared state and the single CLI session make that fragile.

#### 3.2 Debug one failure

Run the single failing test in debug mode in the background, then attach:

```bash
PLAYWRIGHT_HTML_OPEN=never npx playwright test tests/<group>/<scenario>.spec.ts:<line> --debug=cli
## wait for "Debugging Instructions" and the tw-XXXX session name
playwright-cli attach tw-XXXX
```

The test is paused at the start. Step forward or run to until just before the failing action or assertion, then diagnose:

```bash
playwright-cli snapshot                # did the element change / move / rename?
playwright-cli console                 # app-side errors?
playwright-cli requests                # failed request? wrong payload?
playwright-cli show --annotate         # ask the user to point somewhere
```

Common causes: selector drift, new wrapper element, label/ARIA rename, timing (transition, async load), assertion text updated in the app, test data leaking between runs.

Rehearse the corrected interaction with `playwright-cli` — the generated code in the output is what you paste back into the test.

#### 3.3 Apply the fix

Edit the test file: update the locator, assertion, step order, or inputs to match the corrected behaviour. Stop the background debug run. Rerun the single test to confirm green.

Never skip hooks or add sleeps as a fix. Never use `networkidle`.

#### 3.4 Reconcile with the spec

Open the spec referenced by the `// spec:` header in the test file and locate the scenario that matches the test.

- **Fix was purely technical** (locator drift, better assertion shape) and the spec's user-level behaviour still matches the app → leave the spec alone.
- **Fix changed user-visible steps, inputs, order, or expected outcomes** that the spec describes → update the spec to match reality. Keep the scenario id and file path stable; only the step / expect lines change.
- **Unclear whether the app change is intentional** (spec is stale) **or a regression** (test was right, app is wrong) → **stop and ask the user**. Provide:
  - the scenario id (e.g. `2.3`),
  - the spec lines that no longer match,
  - the observed app behaviour (quote a snapshot excerpt or a concrete outcome).

Only after the user answers, either update the spec (intentional change) or file/flag the test as covering a bug (regression).

#### 3.5 Iteration and giving up

- Fix failures one at a time; rerun after each.
- If after thorough investigation you are confident the test is correct but the app is wrong *and* the user has confirmed it's a bug: mark the test `test.fixme(...)` with a comment pointing at the user's decision or issue link. Never silently skip.

---

### Cross-references

| For... | See |
|---|---|
| `--debug=cli` / attach mechanics | [playwright-tests.md](playwright-tests.md) |
| Mocking requests during exploration/generation | [request-mocking.md](request-mocking.md) |
| Managing the CLI browser session | [session-management.md](session-management.md) |

## Tracing

## Tracing

Capture detailed execution traces for debugging and analysis. Traces include DOM snapshots, screenshots, network activity, and console logs.

### Basic Usage

```bash
## Start trace recording
playwright-cli tracing-start

## Perform actions
playwright-cli open https://example.com
playwright-cli click e1
playwright-cli fill e2 "test"

## Stop trace recording
playwright-cli tracing-stop
```

### Trace Output Files

When you start tracing, Playwright creates a `traces/` directory with several files:

#### `trace-{timestamp}.trace`

**Action log** - The main trace file containing:
- Every action performed (clicks, fills, navigations)
- DOM snapshots before and after each action
- Screenshots at each step
- Timing information
- Console messages
- Source locations

#### `trace-{timestamp}.network`

**Network log** - Complete network activity:
- All HTTP requests and responses
- Request headers and bodies
- Response headers and bodies
- Timing (DNS, connect, TLS, TTFB, download)
- Resource sizes
- Failed requests and errors

#### `resources/`

**Resources directory** - Cached resources:
- Images, fonts, stylesheets, scripts
- Response bodies for replay
- Assets needed to reconstruct page state

### What Traces Capture

| Category | Details |
|----------|---------|
| **Actions** | Clicks, fills, hovers, keyboard input, navigations |
| **DOM** | Full DOM snapshot before/after each action |
| **Screenshots** | Visual state at each step |
| **Network** | All requests, responses, headers, bodies, timing |
| **Console** | All console.log, warn, error messages |
| **Timing** | Precise timing for each operation |

### Use Cases

#### Debugging Failed Actions

```bash
playwright-cli tracing-start
playwright-cli open https://app.example.com

## This click fails - why?
playwright-cli click e5

playwright-cli tracing-stop
## Open trace to see DOM state when click was attempted
```

#### Analyzing Performance

```bash
playwright-cli tracing-start
playwright-cli open https://slow-site.com
playwright-cli tracing-stop

## View network waterfall to identify slow resources
```

#### Capturing Evidence

```bash
## Record a complete user flow for documentation
playwright-cli tracing-start

playwright-cli open https://app.example.com/checkout
playwright-cli fill e1 "4111111111111111"
playwright-cli fill e2 "12/25"
playwright-cli fill e3 "123"
playwright-cli click e4

playwright-cli tracing-stop
## Trace shows exact sequence of events
```

### Trace vs Video vs Screenshot

| Feature | Trace | Video | Screenshot |
|---------|-------|-------|------------|
| **Format** | .trace file | .webm video | .png/.jpeg image |
| **DOM inspection** | Yes | No | No |
| **Network details** | Yes | No | No |
| **Step-by-step replay** | Yes | Continuous | Single frame |
| **File size** | Medium | Large | Small |
| **Best for** | Debugging | Demos | Quick capture |

### Best Practices

#### 1. Start Tracing Before the Problem

```bash
## Trace the entire flow, not just the failing step
playwright-cli tracing-start
playwright-cli open https://example.com
## ... all steps leading to the issue ...
playwright-cli tracing-stop
```

#### 2. Clean Up Old Traces

Traces can consume significant disk space:

```bash
## Remove traces older than 7 days
find .playwright-cli/traces -mtime +7 -delete
```

### Limitations

- Traces add overhead to automation
- Large traces can consume significant disk space
- Some dynamic content may not replay perfectly

## Video recording

## Video Recording

Capture browser automation sessions as video for debugging, documentation, or verification. Produces WebM (VP8/VP9 codec).

### Basic Recording

```bash
## Open browser first
playwright-cli open

## Start recording
playwright-cli video-start demo.webm

## Add a chapter marker for section transitions
playwright-cli video-chapter "Getting Started" --description="Opening the homepage" --duration=2000

## Navigate and perform actions
playwright-cli goto https://example.com
playwright-cli snapshot
playwright-cli click e1

## Add another chapter
playwright-cli video-chapter "Filling Form" --description="Entering test data" --duration=2000
playwright-cli fill e2 "test input"

## Stop and save
playwright-cli video-stop
```

### Best Practices

#### 1. Use Descriptive Filenames

```bash
## Include context in filename
playwright-cli video-start recordings/login-flow-2024-01-15.webm
playwright-cli video-start recordings/checkout-test-run-42.webm
```

#### 2. Record entire hero scripts.

When recording a video for the user or as a proof of work, it is best to create a code snippet and execute it with run-code.
It allows inserting appropriate pauses between the actions and annotating the video. There are new Playwright APIs for that.

1) Perform scenario using CLI and take note of all locators and actions. You'll need those locators to request their bounding boxes for highlight.
2) Create a file with the intended script for video (below). Use pressSequentially w/ delay for nice typing, make reasonable pauses.
3) Use playwright-cli run-code --filename your-script.js

**Important**: Overlays are `pointer-events: none` — they do not interfere with page interactions. You can safely keep sticky overlays visible while clicking, filling, or performing any actions on the page.

```js
async page => {
  await page.screencast.start({ path: 'video.webm', size: { width: 1280, height: 800 } });
  await page.goto('https://demo.playwright.dev/todomvc');

  // Show a chapter card — blurs the page and shows a dialog.
  // Blocks until duration expires, then auto-removes.
  // Use this for simple use cases, but always feel free to hand-craft your own beautiful
  // overlay via await page.screencast.showOverlay().
  await page.screencast.showChapter('Adding Todo Items', {
    description: 'We will add several items to the todo list.',
    duration: 2000,
  });

  // Perform action
  await page.getByRole('textbox', { name: 'What needs to be done?' }).pressSequentially('Walk the dog', { delay: 60 });
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.waitForTimeout(1000);

  // Show next chapter
  await page.screencast.showChapter('Verifying Results', {
    description: 'Checking the item appeared in the list.',
    duration: 2000,
  });

  // Add a sticky annotation that stays while you perform actions.
  // Overlays are pointer-events: none, so they won't block clicks.
  const annotation = await page.screencast.showOverlay(`
    <div style="position: absolute; top: 8px; right: 8px;
      padding: 6px 12px; background: rgba(0,0,0,0.7);
      border-radius: 8px; font-size: 13px; color: white;">
      ✓ Item added successfully
    </div>
  `);

  // Perform more actions while the annotation is visible
  await page.getByRole('textbox', { name: 'What needs to be done?' }).pressSequentially('Buy groceries', { delay: 60 });
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.waitForTimeout(1500);

  // Remove the annotation when done
  await annotation.dispose();

  // You can also highlight relevant locators and provide contextual annotations.
  const bounds = await page.getByText('Walk the dog').boundingBox();
  await page.screencast.showOverlay(`
    <div style="position: absolute;
      top: ${bounds.y}px;
      left: ${bounds.x}px;
      width: ${bounds.width}px;
      height: ${bounds.height}px;
      border: 1px solid red;">
    </div>
    <div style="position: absolute;
      top: ${bounds.y + bounds.height + 5}px;
      left: ${bounds.x + bounds.width / 2}px;
      transform: translateX(-50%);
      padding: 6px;
      background: #808080;
      border-radius: 10px;
      font-size: 14px;
      color: white;">Check it out, it is right above this text
    </div>
  `, { duration: 2000 });

  await page.screencast.stop();
}
```

Embrace creativity, overlays are powerful.

#### Overlay API Summary

| Method | Use Case |
|--------|----------|
| `page.screencast.showChapter(title, { description?, duration?, styleSheet? })` | Full-screen chapter card with blurred backdrop — ideal for section transitions |
| `page.screencast.showOverlay(html, { duration? })` | Custom HTML overlay — use for callouts, labels, highlights |
| `disposable.dispose()` | Remove a sticky overlay added without duration |
| `page.screencast.hideOverlays()` / `page.screencast.showOverlays()` | Temporarily hide/show all overlays |

### Tracing vs Video

| Feature | Video | Tracing |
|---------|-------|---------|
| Output | WebM file | Trace file (viewable in Trace Viewer) |
| Shows | Visual recording | DOM snapshots, network, console, actions |
| Use case | Demos, documentation | Debugging, analysis |
| Size | Larger | Smaller |

### Limitations

- Recording adds slight overhead to automation
- Large recordings can consume significant disk space

---

# ref-sp-dev-projects-architecture

_When this applies: Where code should live: feature-first folders, when to share a utility, keeping product code out of scripts/, mixed Python and Node layouts, and numbered folder names. Use when placing new code, splitting a feature, or reviewing repo structure._

# Projects Architecture

Portable structure defaults. A specific repo's top-level folders and wiring live in its conventions
skill (here, `ref-sp-dev-repo-conventions`); language-specific shapes in `ref-sp-py-python`,
`ref-sp-js-javascript`, `ref-sp-js-typescript`; browser-only tools in
`ref-sp-js-web-standalone-template`.

## Features

- Organize by feature, not by type. Keep code, tests, and assets that change together in one
  folder or slice, with tests next to the code they cover when the layout allows it.
- Give each real feature folder a short `README.md`: what it owns, its entrypoints, how to validate
  it.
- A feature never reaches into another feature's internals.
- When a file gets hard to scan, split it by responsibility inside the feature first. Extract pure
  helpers before stateful orchestration.

## Shared code

- Extract a shared utility only once reuse is real and stable; duplicating tiny stable code beats a
  premature shared abstraction.
- No global `utils` or `helpers` bucket without clear internal categories.

## Product code vs scripts

- User-facing behaviour of the product or package lives under the main source tree.
- `scripts/` (or the repo's equivalent maintenance area) holds migrations, scaffolding, dev
  automation, one-off jobs, and thin runtime shims for installed commands.
- An installed CLI keeps its implementation in its feature under `src/`; `scripts/` holds at most
  the smallest shim that calls it. A Node `bin` shim ships with the package, so include it in
  `files`; a Python CLI needs no shim, just `[project.scripts]`.
- Don't leave product behaviour in `scripts/` just because it started there as a prototype.

## Mixed Python and Node repos

- Both languages share feature names and folder ownership: Python under
  `src/<package>/<feature>/`, the Node surface in the same feature slice, not a parallel tree.
- Colocate `main.py` and `main_test.py`, plus the matching Node files when both runtimes expose
  the feature.
- No-build npm packages or Git-installed CLIs that run from `node_modules` use `.mjs` with JSDoc
  (`main.mjs`, `main.test.mjs`), so nothing depends on TypeScript stripping at runtime. Use
  `main.ts` / `main.test.ts` only where TypeScript isn't executed directly as shipped code.
- Each language keeps its own packaging (`pyproject.toml`, `package.json`); split configs such as
  `tsconfig` by runtime surface. Keep cross-runtime helpers narrow and explicit.

```text
scripts/
  billing-cli.mjs           thin shim for the installed CLI (ships)
  data-migration.py         dev-only
src/package_name/
  billing/
    README.md
    main.py
    main_test.py
    main.mjs
    main.test.mjs
```

## Naming

- Folder and file names say what is inside; prefer a domain name over a generic one.
- When siblings form a **sequence**, prefix them with a fixed-width number so a plain sort matches
  the order: `10-new/`, `20-open/`, `90-closed/`.

The numbered-prefix pattern is Linux's `.d` directories (SysV init's `/etc/rc3.d/S20apache2`,
systemd drop-ins). `man 5 sysctl.d`: files are "sorted by their filename in lexicographic order",
and it "is recommended to prefix all filenames with a two-digit number and a dash." Nothing parses
the number; it only drives the sort. Hence: pad to fixed width (`9-` sorts after `10-`), leave gaps
of 10 so inserts never renumber, and keep the top of the range (`99-`) for overrides. Use it only
where order changes meaning (`/etc/cron.d` stays unnumbered). `.d` numbers encode *priority* among
simultaneous entries, while a lifecycle is a *sequence*, so don't import priority idioms like a
`50-` neutral centre.

## Before finishing

- Run the quick structure review pass in `./references/checklist.md`.

## Checklist

## Review Checklist

- Product code lives in feature-owned paths instead of maintenance folders.
- Shared utilities exist because of real reuse, not speculative abstraction.
- Feature boundaries are easy to identify and avoid circular dependencies.
- In multi-package repos, each package owns its own `src/` tree instead of reaching through peer-package internals.
- Scripts, migrations, and repo automation stay separate from shipped product code.
- Tests sit close enough to the owning feature that maintenance cost stays low.

---

# ref-spst-dev-code-conventions

_When this applies: SwiftPost Site Template TypeScript and React code quality standards. Use when: creating components, writing hooks, reviewing TypeScript code, or applying template-specific coding patterns._

# SwiftPost Code Conventions

## Purpose

Enforce consistent TypeScript and React patterns across the monorepo, keeping code simple, strict, readable, and maintainable. Favor obvious code over clever code and prefer structures that stay easy to change.

## When to use this skill

- Creating or modifying React components or hooks.
- Writing TypeScript utility functions or types.
- Reviewing code for type safety and pattern compliance.

## TypeScript Rules

### Strict Typing

- **No `any`:** Strictly banned. Use proper typing, generics, or `unknown` combined with type guards.
- **Strict mode:** The project uses `"strict": true` in tsconfig. Never weaken it.
- **Erasable types:** Prefer erasable syntax. No `enum` (use `as const` objects or union types), no `namespace`, no parameter properties. Use `type` imports (`import type { ... }`) when importing types only.

### Type Inference

- **Let return types be inferred** in most cases. TypeScript's inference is sound — trust it.
- **Explicitly annotate return types** only when defining an API contract (e.g., a service function, a hook's public return shape, or a shared utility that others depend on).
- **Always type function parameters.** Return types can be inferred; input types cannot.

### Type Declarations

- Use `type` over `interface` when the type is not extended. Prefer `type Props = { ... }` for component props that won't be inherited.
- Use `interface` when you need declaration merging or expect extension (e.g., slot prop interfaces).
- Keep types close to usage. Only move to a shared `types.ts` if genuinely reused across multiple files.

## React Component Rules

### Structure

```tsx
import Box from '@swiftpost/elysium/ui/base/Box';
import Text from '@swiftpost/elysium/ui/base/Text';

interface Props {
  title: string;
  children: React.ReactNode;
}

const MyComponent: React.FC<Props> = ({ title, children }) => {
  return (
    <Box>
      <Text>{title}</Text>
      <Box>{children}</Box>
    </Box>
  );
};

export type MyComponentProps = Props;
export default MyComponent;
```

### Rules

- **Const functions:** Always use `const` arrow functions. No `function` declarations for components or utilities.
- **`React.FC<Props>`:** Always use this pattern for component definitions.
- **Props interface:** Always define `interface Props` (omit only if the component takes no props).
- **Export pattern:** Export `type {ComponentName}Props = Props` at the bottom. Default-export the component.
- **Early returns:** Prefer early returns to reduce nesting and keep conditional logic easy to follow.

```tsx
// Good — early return
const UserCard: React.FC<Props> = ({ user }) => {
  if (!user) {
    return null;
  }

  return <Text>{user.name}</Text>;
};

// Bad — nested conditional
const UserCard: React.FC<Props> = ({ user }) => {
  return (
    <Box>
      {user ? <Text>{user.name}</Text> : null}
    </Box>
  );
};
```

## Custom Hook Rules

Hooks must be resilient, typed, and encapsulate their own side effects.

- **Return objects:** Return `{ value, setValue }` instead of tuples for extensibility and readability.
- **Error handling:** Silent failure via `try/catch` is required for browser APIs (e.g., `sessionStorage`, `localStorage`) to prevent hydration crashes.
- **Cleanup:** Always clean up side effects in `useEffect` returns (e.g., `removeEventListener`).
- **Const functions:** Hooks are also const arrow functions.

```tsx
import { useState, useCallback, useEffect } from 'react';

export const useCustomFeature = <TValue,>(initialValue: TValue) => {
  const [value, setInternalValue] = useState<TValue>(initialValue);

  const setValue = useCallback((newValue: TValue) => {
    try {
      setInternalValue(newValue);
    } catch (error) {
      console.error('Feature execution failed:', error);
    }
  }, []);

  return { value, setValue };
};
```

## General Patterns

- **No unnecessary libraries.** Before proposing a new dependency, always ask the user and do a thorough check for alternatives. Write a few lines of TypeScript instead of pulling in a micro-library.
- **Use approved libraries when a dependency is justified.** Prefer `@tanstack/react-query` for async server state, `zod` for schema validation, and `next-intl` for internationalization. Prefer native `Date` and `Intl.DateTimeFormat` for normal date work; use `date-fns` only when the problem genuinely needs more complex date math. Any other dependency still requires explicit user approval after checking for simpler alternatives.
- **Prefer modern APIs.** Use intention-revealing built-ins like `find`, `some`, `every`, `includes`, `Object.hasOwn`, and `at` when they express the behavior directly. Avoid older sentinel-style patterns like `indexOf(...) !== -1` or manual loops when a modern built-in is clearer and equally supported.
- **Curly braces required.** All `if`/`else`/`for`/`while` blocks must use curly braces (enforced by ESLint `curly: ['error', 'all']`).
- **No useless renames.** Destructuring renames must add meaning (enforced by ESLint `no-useless-rename`).
- **Unused variables.** Prefix with `_` if intentionally unused (e.g., `_event`, `_index`).

## Standalone Scripts

Scripts in `scripts/` use `.mts` (TypeScript ES Modules) and run via Node's native type stripping (`node --experimental-strip-types`). This requires **Node >= 22.6**.

### Rules

- All project TypeScript rules apply: no `any`, strict types, `const` arrow functions, `import type` for type-only imports.
- Use `interface` for local type definitions (not `type` — keeps consistency with the rest of the codebase for structured shapes).
- Return type annotations are optional for internal helpers; explicit for exported/public API functions.
- Use `node:` protocol for Node built-in imports (`import fs from 'node:fs'`).
- Do not use `/// <reference types="node" />` in script files. Standalone scripts must live under a tsconfig that provides Node types via `compilerOptions.types`.

### Example

```ts
import type { PathLike } from 'node:fs';
import fs from 'node:fs';

interface Config {
  name: string;
  values?: string[];
}

const readConfig = <T>(filePath: PathLike, fallback: T): T => {
  if (!fs.existsSync(filePath)) {
    return fallback;
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
};
```

---

# ref-spst-dev-config-package

_When this applies: SwiftPost shared config package overview. Use when: editing packages/config, adjusting shared ESLint or TypeScript config, or deciding whether tooling rules belong in the config package._

# SwiftPost Config

## Purpose

Clarify the role of `packages/config` as the shared tooling package for linting and TypeScript configuration. Use this skill when a change affects reusable repo tooling rather than application behavior.

## When to use this skill

- Editing files in `packages/config`.
- Changing shared ESLint or TypeScript defaults.
- Deciding whether a tooling rule belongs in package config or in an app/package implementation.

## Package Responsibility

`packages/config` owns reusable lint and TypeScript configuration for the monorepo.

- Keep shared ESLint config in `eslint.config.mjs` and `eslintBaseConfig.mjs` (ESLint 10; Prettier runs as a lint rule with its options there, so there is no `.prettierrc`).
- Keep shared TS defaults in `tsconfig.json` and `tsconfigBase.json`.
- Do not put app logic, UI code, or Next.js page behavior in this package.

## Change Guidelines

- Favor changes that benefit multiple packages rather than one-off app workarounds.
- If a rule is only needed by one package, prefer solving it in that package unless it clearly belongs in the shared baseline.
- Keep config changes explicit and easy to trace because they affect the entire repo.
- For flat ESLint config files, prefer ESLint's `defineConfig` helper from `eslint/config` and consume `typescript-eslint` via named config exports instead of relying on `tseslint.config()`.

For general code-style guidance, see the `ref-spst-dev-code-conventions` skill. For repo-wide structure, see the `ref-spst-dev-site-architecture` skill.

---

# ref-spst-dev-main-package

_When this applies: SwiftPost main app package overview. Use when: working in packages/main, placing app code, understanding package boundaries, or deciding whether logic belongs in the app package versus another package._

# SwiftPost Main

## Purpose

Clarify the role of `packages/main` as the deployed Next.js app package. Use this skill for package-specific boundaries, entry points, and responsibilities that are specific to SwiftPost's application shell.

## When to use this skill

- Adding or moving code inside `packages/main`.
- Deciding whether logic belongs in the app package or another package.
- Working on route entry points, shared app components, templates, or app-local theme wrappers.

## Package Responsibility

`packages/main` is the deployable Next.js application. It should compose UI and features, not duplicate shared infra that belongs elsewhere.

- Put shared lint and TS config concerns in `@swiftpost/config`.
- Put shared UI primitives and wrappers in `@swiftpost/elysium`.
- Keep app-specific pages, templates, components, and app wiring in `packages/main`.

## Main Entry Points

- `src/app/` for App Router pages, the root layout, `sitemap.ts`, `robots.ts` and the RSS feed.
- `src/content/` for every word and setting the site shows (`site.ts`, `pages.ts`, page texts, projects,
  blog posts, legal MDX).
- `src/components/` for generic sections and frame pieces.
- `src/templates/` for page templates (`PageTemplate`, `BlogPostTemplate`, `LegalPageTemplate`).
- `src/features/` for domain logic (`blog`, `projects`, `legal`).
- `src/lib/metadata.ts` for page metadata.
- `src/styles/` for re-exports of the elysium theme like `staticTheme`.
- `next.config.ts` for static export and the base path.

## Package-Specific Notes

- The app depends on `@swiftpost/elysium` for UI and `@swiftpost/config` for tooling.
- `next.config.ts` sets `output: 'export'`, `trailingSlash`, and the base path from `SITE_BASE_PATH`.
- `packages/main/AGENTS.md` lists the folders and the package's rules in detail.
- Prefer thin route entry points and keep reusable UI logic out of the route file when possible.

## Building on Windows

Git Bash rewrites command-line arguments and settings that start with `/` into Windows paths. For
example, `SITE_BASE_PATH=/my-site yarn build` arrives as `C:/Program Files/Git/my-site`, and
`next.config.ts` rejects it. Turning the rewrite off with `MSYS_NO_PATHCONV=1` breaks Yarn's own
launcher, so it is not a workaround. Set the variable from PowerShell instead
(`$env:SITE_BASE_PATH='/my-site'; yarn build`), or from cmd. CI runs on Linux and is not affected.

For framework-wide rules that can apply to other Next.js projects, see the shared `ref-sp-js-next` skill. For this repo's structure, see the `ref-spst-dev-site-architecture` skill.

---

# ref-spst-dev-site-architecture

_When this applies: SwiftPost Site Template architecture, monorepo layout, package boundaries, import rules, and feature placement. Use when: designing features, structuring components, understanding where code goes, or configuring template-specific tooling._

# Architecture

## Purpose

Define the high-level architectural rules for the repo: how code is organized, how components are composed, how client/server boundaries work, how features stay isolated, and where files go. Favor structures that keep the codebase simple to navigate and maintain over abstractions that add indirection without clear payoff.

For the SwiftPost Elysium UI library reference (components, props, imports, styling helpers), see the **ref-spst-js-elysium** skill.
For SwiftPost-specific styling guidance, see the **ref-spst-js-styling** skill.
For TypeScript/React coding patterns, see the **ref-spst-dev-code-conventions** skill.
For Next.js-specific constraints and page patterns, see the **ref-spst-js-next** skill.

## When to use this skill

- Designing a new feature or component hierarchy.
- Deciding where business logic vs. presentation belongs.
- Understanding where to place new code.
- Setting up a new feature module.
- Navigating the monorepo layout.
- Reviewing modularity and separation of concerns.

## Monorepo Overview

**Turborepo** with **Yarn workspaces**. Three packages:

| Package | Path | Purpose |
|---------|------|---------|
| `@swiftpost/config` | `packages/config/` | Shared ESLint and TypeScript configs |
| `@swiftpost/elysium` | `packages/elysium/` | Internal UI library — thin MUI 7 wrappers + enhanced components |
| `@swiftpost/main` | `packages/main/` | Next.js 16 app (static export, App Router) |

## Local Agent Workspaces

`.agents/local/` holds the local-only agent workspaces. It is ignored by Git and excluded from AI context through the `policy` section of `.agents/config.json`.

| Path | Purpose | Rule |
|------|---------|------|
| `.agents/local/playground/` | Temporary helper scripts, scratch files, generated local artifacts, and other short-lived agent work. | Do not put committed source, durable documentation, or secrets here. Promote anything reusable into the proper package, script, doc, or skill. |
| `.agents/local/tasks/` | Local task tracking, backlog notes, task briefs, validation notes, and temporary planning artifacts. | Keep it local and current. Promote durable decisions into committed docs or skills instead of relying on ignored notes. See `ref-sp-agents-local-tasks` for the lifecycle. |
| `.agents/local/retro/` | Retrospectives captured at the end of substantial work. | Read past retros before similar work. See `ref-sp-agents-retro` for the format. |

This repository follows the portable `.agents/` layout directly, so no path translation is needed when a shared skill refers to it.

## `packages/main/src/` Directory Map

```
src/
├── app/                          # Routes: server pages exporting metadata
│   ├── layout.tsx                # Theme, color-scheme script, cookie notice
│   ├── page.tsx                  # Home, built from Section bands
│   ├── <route>/page.tsx          # about, contact, privacy, terms, construction
│   ├── projects/[slug]/page.tsx  # Static params from content/projects.ts
│   ├── blog/[slug]/page.tsx      # Static params from content/blog/*.mdx
│   ├── blog/feed.xml/route.ts    # RSS, force-static
│   ├── not-found.tsx, sitemap.ts, robots.ts
├── content/                      # All text and settings (see its AGENTS.md)
│   ├── site.ts, pages.ts, home.ts, about.ts, projects.ts
│   ├── blog/*.mdx
│   └── legal/*.mdx
├── components/                   # Generic sections and frame pieces
├── features/                     # Domain modules
│   ├── blog/                     # Posts, MDX rendering, callouts
│   ├── projects/
│   └── legal/
├── lib/metadata.ts               # pageMetadata, absoluteUrl
├── styles/                       # Re-exports of the elysium theme
└── templates/                    # PageTemplate, BlogPostTemplate, LegalPageTemplate
```

## Modularity & Feature Isolation

Fat components are strictly banned. UI components must be presentation-focused.

* **The `features` Directory:** Domain-specific logic (e.g., `storage`, `auth`, `data-processing`) must be encapsulated within `packages/main/src/features/{feature-name}/`. Expose hooks, types, and constants from here. Do not leak business logic into `src/components`.
* **Component Splitting:** Extract complex UI states (e.g., Authenticated vs. Unauthenticated views) into private, sibling components within the same file to keep the main render method clean and readable.
* **No cross-feature imports:** Features must not import from other features. Shared logic goes in `src/components/` (presentation) or a shared utility.

## Feature-First Architecture

Domain logic lives in `packages/main/src/features/<feature-name>/`. Features are self-contained modules that encapsulate their own types, hooks, components, services, and utilities.

### Feature Structure

```
features/<feature-name>/
├── index.ts              # Barrel — re-exports the feature's public API
├── types.ts              # Types, and validation where data enters
├── constants.ts          # Config values, defaults
├── hooks/
│   ├── index.ts          # Barrel for hooks
│   ├── useFeatureData.ts
│   └── useFeatureState.ts
├── components/
│   ├── index.ts          # Barrel for components
│   ├── FeatureDashboard.tsx
│   └── FeatureCard.tsx
├── services/
│   └── featureService.ts # Plain object singletons with async methods
└── utils/
    └── formatters.ts     # Feature-specific helpers
```

### Feature Rules

- **Barrel files:** Every feature root and major subfolder has an `index.ts` that re-exports the public API.
- **Self-contained:** Features must not import from other features. Shared logic goes in `src/components/` or a shared utility.
- **No business logic in components:** `src/components/` is presentation-only. Domain logic stays in `src/features/`.
- **Services are plain objects:** Use object singletons with async methods, not classes.
- **Validate data where it enters:** content files are typed; files read at build time (blog front matter) are checked and fail the build with the file name.

## Composition Guidelines

* **Presentation vs. Logic:** Components in `src/components/` are presentation-only shells. They receive data via props and render UI. All data fetching, state management, and business logic belongs in `src/features/`.
* **Hook Encapsulation:** Domain logic exposed to components should be wrapped in custom hooks that live in `src/features/{feature}/hooks/`. Components consume these hooks — they don't implement the logic inline.
* **Barrel Exports:** Every feature root and major subfolder has an `index.ts` that re-exports the public API. Consumers import from the barrel, not from internal files.

## Reusable Component Architecture

Reusable components that are meant to be flexible and overridable must use the Slots & SlotProps pattern. See the **ref-spst-js-styling** skill for the local styling pattern and **ref-spst-js-elysium** for the concrete package implementation used here.

Key rules:
* Define `SlotProps` for internal elements, `Props` with `slots?`, `slotProps`, and `sx?`.
* Never overwrite `sx` — always merge with `spreadSx`.
* Use `const componentBaseName` (kebab-case) for CSS class targeting.
* Wrap reusable UI components in `memo`.

## Import Rules

Do not guess import paths. Adhere strictly to these conventions:

| What | Import From |
|------|-------------|
| MUI base components | `@swiftpost/elysium/ui/base/{ComponentName}` |
| Enhanced components (Link, Image, etc.) | `@swiftpost/elysium/ui/{ComponentName}` |
| MUI Icons | `@mui/icons-material` |
| Shared layout components | `@/components/{ComponentName}` |
| Feature modules | `@/features/{feature-name}` or `@/features/{feature-name}/{subpath}` |
| Theme values (SSR-safe) | `@/styles/staticTheme` |
| Links/Navigation | `@swiftpost/elysium/ui/Link` (never `next/link` directly) |

## File Placement Guide

| Scenario | Where | Why |
|----------|-------|-----|
| New domain feature | `src/features/<name>/` | Feature-first isolation |
| Shared layout component | `src/components/` | Presentation-only, cross-feature |
| New route/page | `src/app/<route>/page.tsx`, its text in `src/content/` | Server page, content-driven |
| Page text or settings | `src/content/` | Components hold no text |
| Blog post | `src/content/blog/<slug>.mdx` | Read at build time |
| Page template | `src/templates/` | Reusable page layouts |
| Theme config | `src/styles/` | Centralized theming |
| Cross-feature types | `src/types.ts` | Only if genuinely shared |
| Feature-specific types | `src/features/<name>/types.ts` | Keep close to usage |
