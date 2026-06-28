# Tides of Ruin Desktop Builds

The source folder must contain these items:

```text
Tides of Ruin/
|-- assets/
|-- build/
|-- desktop/
|-- js/
|-- BUILDING.md
|-- index.html
|-- package.json
`-- package-lock.json
```

Do not copy `node_modules/` from another operating system. Each computer must install its own dependencies with `npm ci`.

## Run locally

```powershell
npm install
npm start
```

Press `F11` to enter or leave full screen.

## Testing modes

### Shared Screen

Choose **Shared Screen** when all players use one computer. This keeps the original pass-and-play behavior: players pass control when the active player changes.

### Same Network

1. Install or start the app on every computer connected to the same Wi-Fi network.
2. Select **Same Network** on every computer.
3. On the first computer, enter a name and select **Host Game**.
4. If Windows asks about network access, allow access on **Private networks**.
5. The host shares the displayed address, for example `192.168.1.25:41721`.
6. On each other computer, enter a name and the host address, then select **Join Game**.
7. Joining computers receive Player 2, Player 3, and Player 4 seats in connection order.
8. The host chooses the player count, names, resources, rounds, and bot seats, then selects **Start Same Network Game**.
9. Each computer can act only for its assigned player. The host resolves disasters and runs any bots.

The host app must remain open throughout the match. Same Network mode does not require internet access. It works over Wi-Fi or Ethernet as long as all devices can reach each other through the same local router.

## Windows

Build both the installer and the no-install portable application:

```powershell
npm run build:win
```

Artifacts are written to `release/`:

- `Tides-of-Ruin-Setup-1.1.1.exe`
- `Tides-of-Ruin-Portable-1.1.1.exe`

## macOS: start the game

1. Install the current Node.js LTS release from `https://nodejs.org/`.
2. Extract the source ZIP.
3. Open Terminal and enter the extracted folder. You can type `cd ` and drag the folder into the Terminal window.
4. Install the dependencies and start the game:

```bash
npm ci
npm start
```

After the first `npm ci`, start it later with only `npm start`.

## macOS: build the PKG

A macOS `.pkg` must be built on macOS. Run this on an Intel or Apple Silicon Mac:

```bash
npm ci
CSC_IDENTITY_AUTO_DISCOVERY=false npm run build:mac
```

The universal package is written to `release/Tides-of-Ruin-1.1.1-universal.pkg`.

Open the generated installer with:

```bash
open release/Tides-of-Ruin-1.1.1-universal.pkg
```

This local test build is unsigned. macOS may require the user to approve it under **System Settings > Privacy & Security**. Public distribution requires Apple Developer ID signing and notarization.

The project also includes `.github/workflows/build-macos.yml`. Run the **Build macOS PKG** workflow in GitHub Actions and download its artifact when the job finishes.

Unsigned test packages may show operating-system security warnings. Public distribution should use Windows Authenticode signing and Apple Developer ID signing/notarization.
