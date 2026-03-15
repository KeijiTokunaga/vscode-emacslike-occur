import * as vscode from "vscode";
import { occurBuffer, targetBuffer, selectDecorationType } from "./extension";

export const getEditor = (): vscode.TextEditor => {
  let editor = vscode.window.activeTextEditor;
  if (editor === undefined) {
    throw new Error("activeTextEditor is null currently.");
  }
  return editor;
};

// occurバッファでの特動作
export const occurType = async (editor: vscode.TextEditor, text: string) => {
  let lineContent;

  if (text === "n" || text === "j") {
    await moveCursor({ to: "down" });
    let pos = occurBuffer.selection.active;
    lineContent = occurBuffer.document.lineAt(pos.line).text;
  } else if (text === "p" || text === "k") {
    await moveCursor({ to: "up" });
    let pos = occurBuffer.selection.active;
    lineContent = occurBuffer.document.lineAt(pos.line).text;
  } else if (text === "\n" || text === "q") {
    await vscode.commands.executeCommand("setContext", "emacslike.occurActive", false);
    await vscode.commands.executeCommand("workbench.action.closeActiveEditor");
    selectDecorationType.dispose();
  }

  // ターゲットバッファ内のカーソル移動
  if (lineContent) {
    let parts = lineContent.split(/^(\d+):/);
    let path = parts[1];

    jumpCursor(targetBuffer, Number(path) - 1, 0);
  }
};

export const jumpCursor = (
  editor: vscode.TextEditor,
  line: number,
  charactor: number
) => {
  if (line < 0 || editor.document.lineCount < line) {
    return;
  }

  const anchor = new vscode.Position(line, charactor);
  const active = new vscode.Position(line, 1000);
  const decoration = { range: new vscode.Range(anchor, active)};
  editor.setDecorations(selectDecorationType,[decoration]);

  // jump
  editor.selection = new vscode.Selection(anchor, active);
  editor.revealRange(
    new vscode.Range(line, charactor, line, charactor),
    vscode.TextEditorRevealType.Default
  );
};

export const moveCursor = async (options: {
  to: "left" | "right" | "up" | "down";
  select?: boolean;
  by?: "line" | "wrappedLine" | "character" | "halfLine";
}) => {
  await vscode.commands.executeCommand("cursorMove", options);
};
