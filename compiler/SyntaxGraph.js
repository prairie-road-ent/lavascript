import { _programSyntax__lavascript_ } from "./Syntax.js";
import { _irrelevantNull_, _uninitializedNull_ } from "./general.js";
import { makeSyntaxLateralNode__program } from "./SyntaxLateralNode.js";

function makeSyntaxGraph__program({
  graph_syntax,
  graph_lateralOptions,
  graph_lateralTokenMap,
}) {
  return {
    __kind: "SyntaxGraph_Program",
    graph_syntax,
    graph_lateralOptions,
    graph_lateralTokenMap,
  };
}

function makeSyntaxGraph__layer({
  graph_syntax,
  graph_lateralOptions,
  graph_lateralTokenMap,
  layer_entryToken,
  layer_return,
}) {
  return {
    __kind: "SyntaxGraph_Child_Layer",
    child_getTerminalTokenMapActionCode: todo,
    graph_syntax,
    graph_lateralOptions,
    graph_lateralTokenMap,
    layer_entryToken,
    layer_return,
    child_leadingToken: layer_entryToken,
  };
}

function makeSyntaxGraph__token({
  graph_syntax,
  graph_lateralOptions,
  graph_lateralTokenMap,
}) {
  const tokenSyntaxGraphResult = {
    __kind: "SyntaxGraph_Child_Token",
    child_getTerminalTokenMapActionCode: todo,
    graph_syntax,
    graph_lateralOptions,
    graph_lateralTokenMap,
    child_leadingToken: _uninitializedNull_,
  };
  tokenSyntaxGraphResult.child_leadingToken = tokenSyntaxGraphResult;
  return tokenSyntaxGraphResult;
}

function getSyntaxGraph__program({
  programSyntax,
}) {
  return programSyntax.syntax_updateLateralOptions({
    precedingSyntaxGraph: _irrelevantNull_,
    precedingLateralOptionsResult: _irrelevantNull_,
    remainingSyntaxLateralNodes: _irrelevantNull_,
    inheritedOptionGraph: _irrelevantNull_,
    selfLateralOptionsResult: [],
    selfSyntaxLateralNode: makeSyntaxLateralNode__program({
      lateralNode_syntax: programSyntax,
    }),
  });
}

const _programSyntaxGraph__lavascript_ = getSyntaxGraph__program_lavascript({
  programSyntax: _programSyntax__lavascript_,
});

export {
  _programSyntaxGraph__lavascript_,
  makeSyntaxGraph__layer,
  makeSyntaxGraph__token,
};
