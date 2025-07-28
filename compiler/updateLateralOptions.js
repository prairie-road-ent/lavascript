import { getLateralTokenMap__forward } from "./LateralTokenMap.js";
import { getSyntaxGraph__layer, getSyntaxGraph__token } from "./SyntaxGraph.js";
import {
  makeSyntaxLateralNode__layer_forward,
  makeSyntaxLateralNode__layer_terminal,
  makeSyntaxLateralNode__set,
  makeSyntaxLateralNode__setElement,
} from "./SyntaxLateralNode.js";
import { _null__irrelevant_, _null__uninitialized_ } from "./general.js";

function updateLateralOptions__program({
  selfSyntaxLateralNode,
  selfLateralOptionsResult,
}) {
  const programSyntaxGraphResult = makeSyntaxGraph__program({
    graph_syntax: selfSyntaxLateralNode
      .lateralNode_syntax,
    graph_lateralOptions: selfLateralOptionsResult,
    graph_lateralTokenMap: _null__uninitialized_,
  });
  const programLateralOptionsResult = [];
  selfSyntaxLateralNode
    .lateralNode_syntax
    .program_declarations
    .syntax_updateLateralOptions({
      selfLateralOptionsResult: _null__irrelevant_,
      inheritedBlockBodyGraph: _null__irrelevant_,
      remainingSyntaxLateralNodes: _null__irrelevant_,
      precedingSyntaxGraph: programSyntaxGraphResult,
      precedingLateralOptionsResult: selfLateralOptionsResult,
      selfSyntaxLateralNode: makeSyntaxLateralNode__set({
        lateralNode_syntax: selfSyntaxLateralNode
          .lateralNode_syntax
          .program_declarations,
      }),
    });
  programSyntaxGraphResult.graph_lateralTokenMap = selfSyntaxLateralNode
    .lateralNode_getLateralTokenMap({
      lateralOptions: programLateralOptionsResult,
    });
  return programSyntaxGraphResult;
}

// set syntax don't map to a syntax graph. they evaporate during syntax graph compilation
function updateLateralOptions__set({
  selfSyntaxLateralNode,
  precedingSyntaxGraph,
  precedingLateralOptionsResult,
}) {
  selfSyntaxLateralNode
    .lateralNode_syntax
    .set_elements
    .forEach((someElementSyntax) => {
      someElementSyntax.syntax_updateLateralOptions({
        remainingLayerSyntaxLateralNodes: _null__irrelevant_,
        inheritedBlockBodyGraph: _null__irrelevant_,
        selfLateralOptionsResult: _null__irrelevant_,
        precedingSyntaxGraph,
        precedingLateralOptionsResult,
        selfSyntaxLateralNode: makeSyntaxLateralNode__setElement({
          lateralNode_syntax: someElementSyntax,
        }),
      });
    });
}

function updateLateralOptions__declaration_startBlock({
  precedingSyntaxGraph,
  precedingLateralOptionsResult,
  selfSyntaxLateralNode,
}) {
  const startBlockSyntax = selfSyntaxLateralNode.lateralNode_syntax;
  const entryTokenLateralNode = makeSyntaxLateralNode__layer_forward({
    lateralNode_syntax: selfSyntaxLateralNode
      .lateralNode_syntax
      .declaration_keyword,
  });
  const entryTokenRemainingLayerSyntaxLateralNodes = [
    makeSyntaxGraph__layer_terminal({
      lateralNode_syntax: selfSyntaxLateralNode
        .lateralNode_syntax
        .startBlock_body,
    }),
  ];
  const entryTokenGraphResult = makeSyntaxGraph__token({
    graph_syntax: declarationKeywordSyntax,
    graph_lateralOptions: _null__uninitialized_,
    graph_lateralTokenMap: _null__uninitialized_,
  });
  const entryTokenLateralOptionsResult = [];
  entryTokenLateralNode
    .lateralNode_syntax
    .syntax_updateLateralOptions({
      inheritedBlockBodyGraph: _null__irrelevant_,
      precedingSyntaxGraph: _null__irrelevant_,
      precedingLateralOptionsResult: _null__irrelevant_,
      selfSyntaxLateralNode: entryTokenLateralNode,
      remainingLayerSyntaxLateralNodes:
        entryTokenRemainingLayerSyntaxLateralNodes,
      selfLateralOptionsResult: entryTokenLateralOptionsResult,
    });
  entryTokenGraphResult.graph_lateralOptions = entryTokenLateralOptionsResult;
  entryTokenGraphResult.graph_lateralTokenMap = entryTokenLateralNode
    .lateralNode_getLateralTokenMap({
      lateralOptions: entryTokenLateralOptionsResult,
    });
  const declarationLateralOptions = [];
  precedingLateralOptionsResult.push(
    makeSyntaxGraph__layer({
      graph_syntax: selfSyntaxLateralNode
        .lateralNode_syntax,
      layer_return: precedingSyntaxGraph,
      layer_entryToken: entryTokenGraphResult,
      graph_lateralOptions: declarationLateralOptions,
      graph_lateralTokenMap: selfSyntaxLateralNode
        .lateralNode_getLateralTokenMap({
          lateralOptions: declarationLateralOptions,
        }),
    }),
  );
}

export {
  updateLateralOptions__declaration_startBlock,
  updateLateralOptions__program,
  updateLateralOptions__set_declarations,
};
