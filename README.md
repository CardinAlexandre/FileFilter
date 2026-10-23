# File Filter

Adds a search button to the title bar of the VS Code Explorer.
Clicking it opens the file tree find/filter widget, just like the `Ctrl+Alt+F` shortcut.

## Local installation

```powershell
npx @vscode/vsce package
code --install-extension file-filter-0.0.1.vsix
```

Or, without packaging: copy this folder to `%USERPROFILE%\.vscode\extensions\<publisher>.file-filter-0.0.1` and restart VS Code.

## Development

Open this folder in VS Code and press `F5` to launch a test window.
