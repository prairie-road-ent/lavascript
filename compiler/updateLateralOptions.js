import { getLateralTokenMap__forward } from "./LateralTokenMap.js";
import { getSyntaxGraph__layer, getSyntaxGraph__token } from "./SyntaxGraph.js";
import { makeSyntaxLateralNode__set } from "./SyntaxLateralNode.js";
import { _irrelevantNull_, _uninitializedNull_ } from "./general.js";

function updateLateralOptions__program({
  selfSyntaxLateralNode,
  selfLateralOptionsResult,
}) {
  const programSyntaxGraphResult = makeSyntaxGraph__program({
    graph_syntax: selfSyntaxLateralNode.lateralNode_syntax,
    graph_lateralOptions: selfLateralOptionsResult,
    graph_lateralTokenMap: _uninitializedNull_,
  });
  const programLateralOptionsResult = [];
  selfSyntaxLateralNode
    .lateralNode_syntax
    .program_declarations
    .syntax_updateLateralOptions({
      selfLateralOptionsResult: _irrelevantNull_,
      inheritedBlockBodyGraph: _irrelevantNull_,
      remainingSyntaxLateralNodes: _irrelevantNull_,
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
  precedingLateralOptionsResult,
  precedingSyntaxGraph,
}) {
  selfSyntaxLateralNode
    .lateralNode_syntax
    .set_elements
    .forEach((someElementSyntax) => {
      someElementSyntax.syntax_updateLateralOptions({
        remainingLayerSyntaxLateralNodes: _irrelevantNull_,
        inheritedBlockBodyGraph: _irrelevantNull_,
        selfLateralOptionsResult: _irrelevantNull_,
        precedingLateralOptionsResult,
        precedingSyntaxGraph,
        selfSyntaxLateralNode: makeSyntaxLateralNode__setElement({
          lateralNode_syntax: someElementSyntax,
        }),
      });
    });
  //  const declarationLateralOptions = [];
  //  const declarationLateralTokenMap = getLateralTokenMap__terminal({
  //    lateralOptions: declarationLateralOptions,
  //  });
  //  selfSyntaxLateralNode
  //    .lateralNode_syntax
  //    .set_elements
  //    .forEach((someDeclarationSyntax) => {
  //      const entryTokenLateralOptionsResult = [];
  //      someDeclarationSyntax
  //        .declaration_keyword
  //        .syntax_updateLateralOptions({
  //          todo,
  //        });
  //      precedingLateralOptionsResult.push(
  //        makeSyntaxGraph__layer({
  //          graph_syntax: someDeclarationSyntax,
  //          graph_lateralOptions: declarationLateralOptions,
  //          graph_lateralTokenMap: declarationLateralTokenMap,
  //          layer_return: precedingSyntaxGraph,
  //          layer_entryToken: makeSyntaxGraph__token({
  //            graph_syntax: someDeclarationSyntax.declaration_keyword,
  //            graph_lateralOptions: entryTokenLateralOptionsResult,
  //            graph_lateralTokenMap: getLateralTokenMap__forward({
  //              lateralOptions: entryTokenLateralOptionsResult,
  //            }),
  //          }),
  //        }),
  //      );
  //    });
}

function updateLateralOptions__declaration_startBlock() {
	
}

export {
  updateLateralOptions__program,
  updateLateralOptions__set_declarations,
  updateLateralOptions__declaration_startBlock
};
