import { getLateralTokenMap__forward } from "./LateralTokenMap.js";
import {
  makeSyntaxGraph__layer,
  makeSyntaxGraph__program,
  makeSyntaxGraph__token,
} from "./SyntaxGraph.js";
import {
  makeSyntaxLateralNode__layer_forward,
  makeSyntaxLateralNode__layer_terminal,
  makeSyntaxLateralNode__set_declarations,
  makeSyntaxLateralNode__set_forward,
  makeSyntaxLateralNode__token_forward,
  makeSyntaxLateralNode__token_terminal,
} from "./SyntaxLateralNode.js";
import { _null__irrelevant_, _null__uninitialized_ } from "./general.js";

function deriveLateralOptions__program({
  selfSyntaxLateralNode,
}) {
  const programSyntaxGraphResult = makeSyntaxGraph__program({
    graph_syntax: selfSyntaxLateralNode
      .lateralNode_syntax,
    graph_lateralOptions: _null__uninitialized_,
    graph_lateralTokenMap: _null__uninitialized_,
  });
  const programLateralOptionsResult = [];
  selfSyntaxLateralNode
    .lateralNode_syntax
    .program_declarations
    .syntax_deriveLateralOptions({
      inheritedBlockBodyGraph: _null__irrelevant_,
      remainingLayerSyntaxLateralNodes: _null__irrelevant_,
      precedingSyntaxGraph: programSyntaxGraphResult,
      precedingLateralOptionsResult: programLateralOptionsResult,
      selfSyntaxLateralNode: makeSyntaxLateralNode__set_declarations({
        lateralNode_syntax: selfSyntaxLateralNode
          .lateralNode_syntax
          .program_declarations,
      }),
    });
  programSyntaxGraphResult
    .graph_lateralOptions = programLateralOptionsResult;
  programSyntaxGraphResult
    .graph_lateralTokenMap = selfSyntaxLateralNode
      .lateralNode_getLateralTokenMap({
        lateralOptions: programSyntaxGraphResult
          .graph_lateralOptions,
      });
  return programSyntaxGraphResult;
}

// set syntax doesn't map to a syntax graph. it evaporates during syntax graph compilation with each individual element getting its own graph in place of the set
function deriveLateralOptions__set_cyclic({
  selfSyntaxLateralNode,
  inheritedBlockBodyGraph,
  remainingLayerSyntaxLateralNodes,
  precedingSyntaxGraph,
  precedingLateralOptionsResult,
}) {
  selfSyntaxLateralNode
    .lateralNode_deriveNextLateralOptions({
      selfSyntaxGraph: _null__irrelevant_,
      inheritedBlockBodyGraph,
      remainingLayerSyntaxLateralNodes,
      selfLateralOptionsResult: precedingLateralOptionsResult,
    });
  selfSyntaxLateralNode
    .lateralNode_syntax
    .set_elements
    .forEach((someElementSyntax) => {
      someElementSyntax
        .syntax_deriveLateralOptions({
          remainingLayerSyntaxLateralNodes: _null__irrelevant_,
          precedingSyntaxGraph,
          inheritedBlockBodyGraph,
          precedingLateralOptionsResult,
          selfSyntaxLateralNode: makeSyntaxLateralNode__layer_terminal({
            lateralNode_syntax: someElementSyntax,
          }),
        });
    });
}

function deriveLateralOptions__set_expressions({
  //precedingSyntaxGraph,
  selfSyntaxLateralNode,
  inheritedBlockBodyGraph,
  precedingLateralOptionsResult,
}) {
  selfSyntaxLateralNode
    .lateralNode_syntax
    .set_elements
    .forEach((someElementSyntax) => {
      someElementSyntax
        .syntax_deriveLateralOptions({
          remainingLayerSyntaxLateralNodes: _null__irrelevant_,
          precedingSyntaxGraph: _null__irrelevant_,
          inheritedBlockBodyGraph,
          precedingLateralOptionsResult,
          selfSyntaxLateralNode: makeSyntaxLateralNode__layer_terminal({
            lateralNode_syntax: someElementSyntax,
          }),
        });
    });
}

function deriveLateralOptions__body({
  selfSyntaxLateralNode,
  precedingLateralOptionsResult,
  remainingLayerSyntaxLateralNodes,
}) {
  const blockBodyGraphResult = {};
  __deriveLateralOptions__layer_linear({
    // precedingSyntaxGraph,
    pullForwardPossibleLateralOptions__:
      pullForwardPossibleLateralOptions__noOperation,
    selfSyntaxLateralNode,
    precedingLateralOptionsResult,
    remainingLayerSyntaxLateralNodes,
    layerSyntaxGraphResult: blockBodyGraphResult,
    inheritedBlockBodyGraph: blockBodyGraphResult,
    entryTokenLateralNode: makeSyntaxLateralNode__token_forward({
      lateralNode_syntax: selfSyntaxLateralNode
        .lateralNode_syntax
        .body_startDelimiter,
    }),
    entryTokenRemainingLayerSyntaxLateralNodes: [
      makeSyntaxLateralNode__set_forward({
        lateralNode_syntax: selfSyntaxLateralNode
          .lateralNode_syntax
          .body_statements,
      }),
      makeSyntaxLateralNode__token_terminal({
        lateralNode_syntax: selfSyntaxLateralNode
          .lateralNode_syntax
          .body_endDelimiter,
      }),
    ],
  });
}

function deriveLateralOptions__body_inherited({
  precedingLateralOptionsResult,
  inheritedBodyBlockGraph,
}) {
  precedingLateralOptionsResult
    .push(inheritedBodyBlockGraph);
}

function __deriveLateralOptions__layer_linear({
  // precedingSyntaxGraph,
  // NOTE: layerSyntaxGraphResult is needed to accomodate inheritedBlockBodyGraph configuration from body_base
  layerSyntaxGraphResult,
  selfSyntaxLateralNode,
  inheritedBlockBodyGraph,
  entryTokenLateralNode,
  entryTokenRemainingLayerSyntaxLateralNodes,
  remainingLayerSyntaxLateralNodes,
  precedingLateralOptionsResult,
  pullForwardPossibleLateralOptions__,
}) {
  Object.assign(
    layerSyntaxGraphResult,
    makeSyntaxGraph__layer({
      layer_return: layerSyntaxGraphResult,
      graph_syntax: selfSyntaxLateralNode
        .lateralNode_syntax,
      layer_entryToken: deriveEntryTokenGraph({
        entryTokenLateralNode,
        inheritedBlockBodyGraph,
        entryTokenRemainingLayerSyntaxLateralNodes,
      }),
      graph_lateralOptions: _null__uninitialized_,
      graph_lateralTokenMap: _null__uninitialized_,
    }),
  );
  const layerLateralOptionsResult = [];
  selfSyntaxLateralNode
    .lateralNode_deriveNextLateralOptions({
      inheritedBlockBodyGraph,
      remainingLayerSyntaxLateralNodes,
      selfSyntaxGraph: layerSyntaxGraphResult,
      selfLateralOptionsResult: layerLateralOptionsResult,
    });
  layerSyntaxGraphResult
    .graph_lateralOptions = layerLateralOptionsResult;
  layerSyntaxGraphResult
    .graph_lateralTokenMap = selfSyntaxLateralNode
      .lateralNode_getLateralTokenMap({
        lateralOptions: layerLateralOptionsResult,
      });
  precedingLateralOptionsResult
    .push(layerSyntaxGraphResult);
  // NOTE: the lnvocation location of pullForward could matter though for now its being done after self is pushed to precedingLateralOptions because the flow feels more correct and having options map to their defined order makes more sense but their is potential for a bug to manifest in the case that a dynamic name token is optional in a layer (outside the context of a setElement) and the options that are pull forward are after the name token which is expected but the problem would be that getLateralTokenMap functions are dumb in that they spread tokens in the order that they are in the options array thus when spreading the dynamic name token it would fail to trace the paths in case of overlap of the options that were pull forward because they would be after the dynamic name token
  pullForwardPossibleLateralOptions__({
    precedingLateralOptionsResult,
    selfLateralOptionsResult: layerLateralOptionsResult,
  });
}

function pullForwardPossibleLateralOptions__noOperation() {}

function pullForwardPossibleLateralOptions__optional({
  precedingLateralOptionsResult,
  selfLateralOptionsResult,
}) {
  precedingLateralOptionsResult
    .push(...selfLateralOptionsResult);
}

function __deriveLateralOptions__layer_setElement_cyclic({
  precedingLateralOptionsResult,
  selfSyntaxLateralNode,
  precedingSyntaxGraph,
  inheritedBlockBodyGraph,
  entryTokenLateralNode,
  entryTokenRemainingLayerSyntaxLateralNodes,
}) {
  // cyclic setElements return to precedingSyntaxGraph thus they have no lateral options themselves
  const layerLateralOptions = [];
  precedingLateralOptionsResult.push(
    makeSyntaxGraph__layer({
      graph_syntax: selfSyntaxLateralNode
        .lateralNode_syntax,
      layer_return: precedingSyntaxGraph,
      graph_lateralOptions: layerLateralOptions,
      graph_lateralTokenMap: selfSyntaxLateralNode
        .lateralNode_getLateralTokenMap({
          lateralOptions: layerLateralOptions,
        }),
      layer_entryToken: deriveEntryTokenGraph({
        entryTokenLateralNode,
        inheritedBlockBodyGraph,
        entryTokenRemainingLayerSyntaxLateralNodes,
      }),
    }),
  );
}

// expression elements are assumed to always be the terminal element in a layer
function __deriveLateralOptions__layer_setElement_expression({
  precedingLateralOptionsResult,
  selfSyntaxLateralNode,
  entryTokenLateralNode,
  inheritedBlockBodyGraph,
  entryTokenRemainingLayerSyntaxLateralNodes,
  // remainingLayerSyntaxLateralNodes,
  // precedingSyntaxGraph
}) {
  const emptyLayerLateralOptions = [];
  const syntaxGraphResult = makeSyntaxGraph__layer({
    graph_syntax: selfSyntaxLateralNode
      .lateralNode_syntax,
    graph_lateralOptions: emptyLayerLateralOptions,
    graph_lateralTokenMap: selfSyntaxLateralNode
      .lateralNode_getLateralTokenMap({
        lateralOptions: emptyLayerLateralOptions,
      }),
    layer_entryToken: deriveEntryTokenGraph({
      entryTokenLateralNode,
      inheritedBlockBodyGraph,
      entryTokenRemainingLayerSyntaxLateralNodes,
    }),
    layer_return: _null__uninitialized_,
  });
  syntaxGraphResult
    .layer_return = syntaxGraphResult;
  precedingLateralOptionsResult
    .push(syntaxGraphResult);
}

function deriveEntryTokenGraph({
  entryTokenLateralNode,
  inheritedBlockBodyGraph,
  entryTokenRemainingLayerSyntaxLateralNodes,
}) {
  return entryTokenLateralNode
    .lateralNode_syntax
    .syntax_deriveLateralOptions({
      precedingSyntaxGraph: _null__irrelevant_,
      precedingLateralOptionsResult: [],
      inheritedBlockBodyGraph,
      selfSyntaxLateralNode: entryTokenLateralNode,
      remainingLayerSyntaxLateralNodes:
        entryTokenRemainingLayerSyntaxLateralNodes,
    });
}

function deriveLateralOptions__literal({
  selfSyntaxLateralNode,
  precedingLateralOptionsResult,
  remainingLayerSyntaxLateralNodes,
}) {
  __deriveLateralOptions__layer_linear({
    // precedingSyntaxGraph,
    inheritedBlockBodyGraph: _null__irrelevant_,
    entryTokenRemainingLayerSyntaxLateralNodes: _null__irrelevant_,
    pullForwardPossibleLateralOptions__:
      pullForwardPossibleLateralOptions__noOperation,
    selfSyntaxLateralNode,
    precedingLateralOptionsResult,
    remainingLayerSyntaxLateralNodes,
    layerSyntaxGraphResult: {},
    entryTokenLateralNode: makeSyntaxLateralNode__token_terminal({
      lateralNode_syntax: selfSyntaxLateralNode
        .lateralNode_syntax
        .literal_token,
    }),
  });
}

function deriveLateralOptions__token({
  selfSyntaxLateralNode,
  inheritedBlockBodyGraph,
  precedingLateralOptionsResult,
  remainingLayerSyntaxLateralNodes,
}) {
  const tokenSyntaxGraphResult = makeSyntaxGraph__token({
    graph_syntax: selfSyntaxLateralNode
      .lateralNode_syntax,
    graph_lateralOptions: _null__uninitialized_,
    graph_lateralTokenMap: _null__uninitialized_,
  });
  const tokenLateralOptionsResult = [];
  selfSyntaxLateralNode
    .lateralNode_deriveNextLateralOptions({
      inheritedBlockBodyGraph,
      remainingLayerSyntaxLateralNodes,
      selfSyntaxGraph: tokenSyntaxGraphResult,
      selfLateralOptionsResult: tokenLateralOptionsResult,
    });
  tokenSyntaxGraphResult
    .graph_lateralOptions = tokenLateralOptionsResult;
  tokenSyntaxGraphResult
    .graph_lateralTokenMap = selfSyntaxLateralNode
      .lateralNode_getLateralTokenMap({
        lateralOptions: tokenLateralOptionsResult,
      });
  precedingLateralOptionsResult
    .push(tokenSyntaxGraphResult);
  return tokenSyntaxGraphResult;
}

function deriveLateralOptions__declaration_startBlock({
  precedingSyntaxGraph,
  selfSyntaxLateralNode,
  precedingLateralOptionsResult,
}) {
  __deriveLateralOptions__layer_setElement_cyclic({
    // selfLateralOptionsResult,
    // remainingSyntaxLateralNodes,
    inheritedBlockBodyGraph: _null__irrelevant_,
    precedingSyntaxGraph,
    selfSyntaxLateralNode,
    precedingLateralOptionsResult,
    entryTokenLateralNode: makeSyntaxLateralNode__token_forward({
      lateralNode_syntax: selfSyntaxLateralNode
        .lateralNode_syntax
        .declaration_keyword,
    }),
    entryTokenRemainingLayerSyntaxLateralNodes: [
      makeSyntaxLateralNode__layer_terminal({
        lateralNode_syntax: selfSyntaxLateralNode
          .lateralNode_syntax
          .startBlock_body,
      }),
    ],
  });
}

function deriveLateralOptions__statement_declaration_data({
  precedingSyntaxGraph,
  selfSyntaxLateralNode,
  precedingLateralOptionsResult,
}) {
  __deriveLateralOptions__layer_setElement_cyclic({
    // selfLateralOptionsResult,
    // remainingSyntaxLateralNodes,
    inheritedBlockBodyGraph: _null__irrelevant_, // dont think this is relevant
    precedingSyntaxGraph,
    selfSyntaxLateralNode,
    precedingLateralOptionsResult,
    entryTokenLateralNode: makeSyntaxLateralNode__token_forward({
      lateralNode_syntax: selfSyntaxLateralNode
        .lateralNode_syntax
        .declaration_keyword,
    }),
    entryTokenRemainingLayerSyntaxLateralNodes: [
      makeSyntaxLateralNode__token_forward({
        lateralNode_syntax: selfSyntaxLateralNode
          .lateralNode_syntax
          .data_name,
      }),
      makeSyntaxLateralNode__token_forward({
        lateralNode_syntax: selfSyntaxLateralNode
          .lateralNode_syntax
          .data_assignmentDelimiter,
      }),
      makeSyntaxLateralNode__layer_terminal({
        lateralNode_syntax: selfSyntaxLateralNode
          .lateralNode_syntax
          .data_expressions,
      }),
    ],
  });
}

export {
  deriveLateralOptions__body,
  deriveLateralOptions__body_inherited,
  deriveLateralOptions__declaration_startBlock,
  deriveLateralOptions__literal,
  deriveLateralOptions__program,
  deriveLateralOptions__set_cyclic,
  deriveLateralOptions__set_expressions,
  deriveLateralOptions__statement_declaration_data,
  deriveLateralOptions__token,
};
