const vscode = require('vscode');

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('fileFilter.find', async () => {
      await vscode.commands.executeCommand('workbench.files.action.focusFilesExplorer');
      await vscode.commands.executeCommand('list.find');
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
