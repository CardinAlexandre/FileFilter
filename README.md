# Explorer Search Button

**Search for a file in the VS Code Explorer with one click.** VS Code already has this search, but only behind a shortcut (`Ctrl+Alt+F`). This extension adds the missing button.

![Clicking the search button in the Explorer, then typing "cart" to highlight the matching files](docs/demo.gif)

## Install

[Get it on the Marketplace](https://marketplace.visualstudio.com/items?itemName=AlexandreCardin.explorer-search-button), or run:

```bash
code --install-extension AlexandreCardin.explorer-search-button
```

The button appears when you hover over the Explorer. To only show the matching files, use the filter icon next to the search field.

## How it works

The extension has no dependency and collects no data. It only runs two built-in VS Code commands: one focuses the Explorer, the other opens its search field.

## Development

Open this folder in VS Code and press `F5` to launch a test window. To build the package:

```bash
npx @vscode/vsce package
```

## License

[MIT](LICENSE)
