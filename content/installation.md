# Installation

Install ThreadShelf Enhanced from its source release into a writable directory. The supplied setup scripts install a project-local Node.js and npm runtime, install locked dependencies, and build the web interface and server. They preserve an existing `.env` and create one from `.env.example` when needed.

## Choose a distribution

Download the [1.5.0 source ZIP](https://github.com/Davoda1/ThreadShelf-Enhanced/releases/download/v1.5.0/ThreadShelf-Enhanced-1.5.0-Source.zip) or [source TAR.GZ](https://github.com/Davoda1/ThreadShelf-Enhanced/releases/download/v1.5.0/ThreadShelf-Enhanced-1.5.0-Source.tar.gz). Keep [SHA256SUM.txt](https://github.com/Davoda1/ThreadShelf-Enhanced/releases/download/v1.5.0/SHA256SUM.txt) beside the archive and verify its matching entry before extraction. See the [release record](https://github.com/Davoda1/ThreadShelf-Enhanced/releases/tag/v1.5.0) for release notes.

To check out the same tagged source with Git, run:

```bash
git clone --branch v1.5.0 --single-branch https://github.com/Davoda1/ThreadShelf-Enhanced.git
cd ThreadShelf-Enhanced
```

This checkout identifies the released source. The development branch can contain later changes. Enhanced is a private npm package distributed through GitHub source releases; `npx threadshelf` installs the upstream project, not this fork.

## Requirements

| Platform | Setup prerequisites |
| --- | --- |
| Linux x64 or ARM64 | Bash, `curl` or `wget`, `tar`, `sha256sum`, and system libraries compatible with the selected official Node binary |
| Windows x64 or ARM64 | PowerShell, network access for setup, and a writable extraction directory |
| Existing Node installation | Node 24 or newer plus an npm version compatible with the selected Node release and repository lockfile |

The 1.5.0 setup scripts select Node.js 26.15.0 LTS and npm 12.2.3 by default. The scripts verify the Node download against the official SHA-256 checksum list and run the staged binary before replacing an existing runtime. They do not change the global Node installation or shell profile, and administrator access is not required for the project setup. Operating-system prerequisites may need separate installation; for example, the current Linux runtime requires `libatomic.so.1`.

A GPU is not required for archive search. Embeddings use CPU by default. AI generation and speech have separate model, platform, memory and download requirements; review those features after the archive works.

## Install on Linux

From the extracted source directory:

```bash
bash setup-threadshelf.sh
./threadshelf-enhanced --check-runtime
./threadshelf-enhanced
```

Open [http://localhost:3000](http://localhost:3000). For setup followed immediately by startup, use:

```bash
bash setup-threadshelf.sh --start
```

For later starts, run `./threadshelf-enhanced`. The launcher uses the compiled application and local runtime without reinstalling dependencies. It resolves the installation from its own location, including through a symlink. `THREADSHELF_ENHANCED_DIR` can select a different installation explicitly.

Press **Ctrl+C** in the server terminal to stop. The launcher waits for the child process to exit, prints `CTRL-C`, and treats an intentional interrupt as a successful stop. Startup and runtime errors retain their failure status. No terminal multiplexer is required.

## Install on Windows

Open PowerShell in the extracted source directory and run:

```powershell
.\setup-threadshelf.ps1 -Start
```

If Windows blocks a downloaded script, review it first, then unblock that file:

```powershell
Unblock-File .\setup-threadshelf.ps1
```

An organization-managed execution policy still applies. Do not disable policy globally to work around a setup failure.

For subsequent starts, the following discovers the runtime installed for the operating system's architecture without embedding a patch number:

```powershell
$tsArch = [System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture.ToString().ToLowerInvariant()
$tsNodes = @(Get-ChildItem -Path ".\.local\node-v*-win-$tsArch\node.exe" -File)
if ($tsNodes.Count -ne 1) {
    throw 'Select the intended local node.exe explicitly; expected exactly one installed runtime.'
}
& $tsNodes[0].FullName .\dist\src\server.js
```

Run this from the installation directory. If several runtimes are present, use the complete `node.exe` path for the version selected during setup. Re-running `setup-threadshelf.ps1 -Start` is also supported, but performs dependency installation and a build before startup.

## Setup controls

| Purpose | Linux | PowerShell |
| --- | --- | --- |
| Install and start | `--start` | `-Start` |
| Install runtime only | `--runtime-only` | `-RuntimeOnly` |
| Select a Node version | `--node-version VERSION` | `-NodeVersion VERSION` |
| Select an npm version | `--npm-version VERSION` | `-NpmVersion VERSION` |

Replace `VERSION` with a complete compatible version number. The environment alternatives are `THREADSHELF_NODE_VERSION` and `THREADSHELF_NPM_VERSION`. An explicit setup argument takes precedence. The Linux launcher must use the same `THREADSHELF_NODE_VERSION` when setup used a non-default runtime. Runtime-only mode does not build the application or create its configuration.

Use the defaults shipped with the selected release unless there is a specific compatibility requirement. Node 24 is the minimum for the importer's lossless handling of large JSON integer tokens. A higher Node requirement can come from the selected npm release; the current npm 12 line requires at least Node 24.15 within Node 24.

## Use an existing compatible runtime

With Node and npm already available:

```bash
npm ci
npm run build
npm start
```

One root `npm ci` installs both server and client workspaces. Do not separately install unpinned client dependencies. To choose another port for this startup:

```bash
npm start -- 3001
```

## Optional complete icon catalogue

The ordinary source setup builds the public reader with 2,280 verified icon
shapes. With a supported standalone export viewer or a recognized complete
`official-icon-data.js` that you are entitled to use, you can build a separate
reader with all 2,457 shapes.

### Obtain the local build input

If you already hold a complete catalogue, check the two accepted SHA-256 values
in [the application guide](https://github.com/Davoda1/ThreadShelf-Enhanced/blob/fdd3f9b1a6ee902e7d218981a2ef405ea5f21875/docs/CONVERSATION-DISPLAY.md#optional-complete-icon-catalogue).
The builder requires a readable regular file at most 3 MiB in size. You can
skip extraction when its bytes match either digest.

Alternatively, use the supported standalone `index.html` titled **Your Privacy
Export**. From the 1.5.0 source installation, run the included extractor with
Python 3.9 or newer. It reads a regular viewer file of at most 32 MiB and the
bundled icon data. The supported inline module is 17,345,922 bytes and has
SHA-256 `c3500746555483fbac7ae928ad21c876c47865c2b7cf1d760ed5ed27ca929a0e`.
Other viewer revisions and ordinary `chat.html` conversations are rejected.

Choose an existing, writable local destination directory outside the checkout
and a new output filename. On Unix, the destination filesystem must support
hard links. On Windows, the extractor publishes the result with a no-overwrite
rename.

```bash
python3 scripts/extract-viewer-icons.py /path/to/export-viewer/index.html /path/to/local-icons/official-icon-data.js
```

```powershell
py -3 .\scripts\extract-viewer-icons.py 'C:\export-viewer\index.html' 'C:\local-icons\official-icon-data.js'
```

The extractor reads the inline module as data without running scripts,
contacting a network service or reading conversations. The resulting catalogue
has SHA-256 `a554549e2b24b2a65894b454e8c21fb1055b73286b81fd6a65524ca4ce3e4dfc`.

### Build and start the local reader

The examples use the 1.5.0 setup runtime for x64. Adjust the runtime directory
for ARM64 or another installed version. Run the commands from the software
installation directory after completing setup, including the locked development
dependencies and the server build. Replace the sample path with the absolute path
to your accepted catalogue outside the checkout. Stop the existing server before
starting the selected client.

**Linux (Bash)**

```bash
export PATH="$PWD/.local/node-v26.15.0-linux-x64/bin:$PATH"
export THREADSHELF_LOCAL_ICON_CATALOGUE=/path/to/local-icons/official-icon-data.js
npm run build:local-icons --workspace client
```

After the local build succeeds, start the installation:

```bash
THREADSHELF_LOCAL_ICON_CLIENT=1 ./threadshelf-enhanced
```

**Windows (PowerShell)**

```powershell
$tsRuntime = (Resolve-Path .\.local\node-v26.15.0-win-x64).Path
$env:Path = "$tsRuntime;$env:Path"
$env:THREADSHELF_LOCAL_ICON_CATALOGUE = 'C:\local-icons\official-icon-data.js'
npm.cmd run build:local-icons --workspace client
```

After the local build succeeds, start the installation:

```powershell
$env:THREADSHELF_LOCAL_ICON_CLIENT = '1'
& "$tsRuntime\node.exe" .\dist\src\server.js
```

The separate client is built in `.local/icon-client/`. Keep its output and
the enclosing `.local` as ordinary writable directories. Once its dependencies
are installed, this build can run offline. Keep the catalogue outside the
software installation and rebuild the local client after each software update.
To make the selection persistent, put `THREADSHELF_LOCAL_ICON_CLIENT=1` in the
server's active `.env` file (beside the setup scripts in a standard installation).
To restore the standard client, remove the
setting from `.env` and the server startup environment, then restart.
If the local client is explicitly selected and its versioned build is missing,
startup stops with a build instruction. Rebuild it or clear the setting before
restarting. Existing conversations can be opened in either reader.

## Verify the first start

1. Confirm the terminal reports a listening server.
2. Open the web interface and check that the archive is reachable.
3. Read [configuration](/configuration/) before changing storage or network settings.
4. Follow [Quick start](/quick-start/) with a small synthetic or non-sensitive export.
5. Allow the first embedding-model download to finish before judging indexing performance.

This is a local server application: closing its terminal stops the service. For an existing archive, follow [Backup and migration](/backup-migration/) before installing over or moving any data.

## Source references

- [Offline viewer icon extractor](https://github.com/Davoda1/ThreadShelf-Enhanced/blob/fdd3f9b1a6ee902e7d218981a2ef405ea5f21875/scripts/extract-viewer-icons.py)
- [Enhanced installation guide](https://github.com/Davoda1/ThreadShelf-Enhanced/blob/fdd3f9b1a6ee902e7d218981a2ef405ea5f21875/README.md)
- [Linux setup script](https://github.com/Davoda1/ThreadShelf-Enhanced/blob/fdd3f9b1a6ee902e7d218981a2ef405ea5f21875/setup-threadshelf.sh)
- [Windows setup script](https://github.com/Davoda1/ThreadShelf-Enhanced/blob/fdd3f9b1a6ee902e7d218981a2ef405ea5f21875/setup-threadshelf.ps1)
- [Linux launcher](https://github.com/Davoda1/ThreadShelf-Enhanced/blob/fdd3f9b1a6ee902e7d218981a2ef405ea5f21875/threadshelf-enhanced)
