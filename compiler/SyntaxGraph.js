import { _programSyntax__lavascript_ } from "./Syntax.js";
import { _null__irrelevant_, _null__uninitialized_ } from "./general.js";
import { makeSyntaxLateralNode__program } from "./SyntaxLateralNode.js";
import {
  _TokenMapAction__newToken_,
  _TokenMapAction__startLayer_,
} from "./TokenMapAction.js";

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
    child_getTerminalTokenMapActionCode: _TokenMapAction__startLayer_
      .startLayer_getTokenMapActionCode,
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
    child_getTerminalTokenMapActionCode: _TokenMapAction__newToken_
      .newToken_getTokenMapActionCode,
    graph_syntax,
    graph_lateralOptions,
    graph_lateralTokenMap,
    child_leadingToken: _null__uninitialized_,
  };
  tokenSyntaxGraphResult
    .child_leadingToken = tokenSyntaxGraphResult;
  return tokenSyntaxGraphResult;
}

function getSyntaxGraph__program({
  programSyntax,
}) {
  return programSyntax
    .syntax_deriveLateralOptions({
      precedingSyntaxGraph: _null__irrelevant_,
      precedingLateralOptionsResult: _null__irrelevant_,
      remainingSyntaxLateralNodes: _null__irrelevant_,
      inheritedOptionGraph: _null__irrelevant_,
      selfSyntaxLateralNode: makeSyntaxLateralNode__program({
        lateralNode_syntax: programSyntax,
      }),
    });
}

const _programSyntaxGraph__lavascript_ = getSyntaxGraph__program({
  programSyntax: _programSyntax__lavascript_,
});

export {
  _programSyntaxGraph__lavascript_,
  makeSyntaxGraph__layer,
  makeSyntaxGraph__program,
  makeSyntaxGraph__token,
};
