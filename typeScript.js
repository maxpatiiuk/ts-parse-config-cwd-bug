import { styleText } from "node:util";
import ts from "typescript";

parseTypeScriptConfig("tsconfig.json");
parseTypeScriptConfig("tsconfig.build.json");
parseTypeScriptConfig("tsconfig.build.strict.json");

/**
 * @param {string} tsConfigFileName
 */
function parseTypeScriptConfig(tsConfigFileName) {
  const directoryPath = "package/";
  const raw = ts.readConfigFile(
    directoryPath + tsConfigFileName,
    ts.sys.readFile
  );
  const resolved = ts.parseJsonConfigFileContent(
    raw.config,
    ts.sys,
    directoryPath,
    undefined,
    tsConfigFileName
  );

  console.log(
    directoryPath + tsConfigFileName,
    "\ninclude list:",
    resolved.raw.include,
    resolved.raw.include.includes("*.ts")
      ? styleText("green", "(CORRECT)")
      : styleText("red", "(WRONG)"),
    "\nfiles:",
    resolved.fileNames,
    "\n",
    ts.formatDiagnosticsWithColorAndContext(resolved.errors, {
      getCanonicalFileName: (file) => file,
      getCurrentDirectory: ts.sys.getCurrentDirectory,
      getNewLine: () => ts.sys.newLine,
    }),
    "\n\n"
  );
  debugger;
}
