import { readModuleBytes__deno } from "./deno.js";
import { _programSyntaxGraph__lavascript_ } from "./SyntaxGraph.js";
import {
  _tokenMapActions__handleParseMatch_,
  getActionCodeBaseValue,
} from "./TokenMapAction.js";
import { _null__uninitialized_ } from "./general.js";

function parseProgram__lavascript__deno({
  programStartPath,
}) {
  return __parseProgram({
    parseProgramModule__: parseProgramModule__lavascript,
    readModuleBytes__: readModuleBytes__deno,
    programStartPath,
  });
}

async function __parseProgram({
  parseProgramModule__,
  readModuleBytes__,
  programStartPath,
}) {
  var startModule = parseProgramModule__({
    programStartPath,
    moduleBytes: await readModuleBytes__({
      modulePath: programStartPath,
    }),
  });
}

function parseProgramModule__lavascript({
  moduleBytes,
}) {
  return __parseProgramModule({
    programSyntaxGraph__: _programSyntaxGraph__lavascript_,
    moduleBytes,
  });
}

function __parseProgramModule({
  programSyntaxGraph__,
  moduleBytes,
}) {
  var parseState = {
    moduleByteIndex: 0,
    moduleByteAsciiCode: null,
    tokenMapColumnOffset: 0,
    tokenMapActionCode: null,
    actionCodeBaseValue: null,
    tokenAsciiCodes: [],
    currentGraph: programSyntaxGraph__,
    currentBaseGraph: programSyntaxGraph__,
    baseGraphStack: [],
    // TODO setup syntaxNodeResult stuff
    currentSyntaxNodeResult: _null__uninitialized_,
    syntaxNodeResultStack: [],
  };
  parseState
    .currentSyntaxNodeResult = parseState
      .currentBaseGraph
      .graph_syntax
      .base_initializeSyntaxNodeResult(parseState);
  ///
  while (parseState.moduleByteIndex < moduleBytes.byteLength) {
    parseState.moduleByteAsciiCode = moduleBytes[parseState.moduleByteIndex];
    console.log(
      `[${parseState.moduleByteIndex}]: ${parseState.moduleByteAsciiCode} => ${
        String.fromCharCode(parseState.moduleByteAsciiCode)
      }`,
    );
    updateParseState(parseState);
    parseState
      .moduleByteIndex = parseState.moduleByteIndex + 1;
  }
  console.log(parseState.currentSyntaxNodeResult);
}

function updateParseState(
  parseState,
) {
  parseState
    .tokenMapActionCode = parseState.currentGraph
      .graph_lateralTokenMap[
        parseState.moduleByteAsciiCode + parseState.tokenMapColumnOffset
      ];
  parseState
    .actionCodeBaseValue = getActionCodeBaseValue(
      parseState.tokenMapActionCode,
    );
  _tokenMapActions__handleParseMatch_[parseState.actionCodeBaseValue](
    parseState,
  );
}

function resetTokenParseState(
  parseState,
) {
  parseState
    .tokenMapColumnOffset = 0;
  parseState
    .tokenAsciiCodes
    .length = 0;
}

export {
  parseProgram__lavascript__deno,
  resetTokenParseState,
  updateParseState,
};
