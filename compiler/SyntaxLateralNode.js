import { getLateralTokenMap__forward } from "./LateralTokenMap.js";
import { _null__irrelevant_ } from "./general.js";

function makeSyntaxLateralNode__program({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Program",
    lateralNode_deriveNextLateralOptions: _null__irrelevant_,
    lateralNode_getLateralTokenMap: getLateralTokenMap__forward,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__set_declarations({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Set_Declarations",
    lateralNode_getLateralTokenMap: _null__irrelevant_,
    lateralNode_deriveNextLateralOptions: deriveNextLateralOptions__noOperation,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__set_forward({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Set_Forward",
    lateralNode_getLateralTokenMap: _null__irrelevant_,
    lateralNode_deriveNextLateralOptions: deriveLateralOptions__forward,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__layer_forward({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Layer_Forward",
    lateralNode_deriveNextLateralOptions: deriveNextLateralOptions__forward,
    lateralNode_getLateralTokenMap: getLateralTokenMap__forward,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__layer_terminal({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Layer_Terminal",
    lateralNode_deriveNextLateralOptions: deriveNextLateralOptions__terminal,
    lateralNode_getLateralTokenMap: getLateralTokenMap__terminal,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__token_static_forward({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Token_Static_Forward",
    lateralNode_deriveNextLateralOptions: deriveNextLateralOptions__forward,
    lateralNode_getLateralTokenMap: getLateralTokenMap__forward,
    token_spreadOnTokenMap: todo, // TODO
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__token_static_terminal({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Token_Static_Terminal",
    lateralNode_deriveNextLateralOptions: deriveNextLateralOptions__terminal,
    lateralNode_getLateralTokenMap: getLateralTokenMap__terminal,
    token_spreadOnTokenMap: todo, // TODO
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__token_dynamic_forward({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Token_Dynamic_Forward",
    lateralNode_deriveNextLateralOptions: deriveNextLateralOptions__forward,
    lateralNode_getLateralTokenMap: getLateralTokenMap__forward,
    token_spreadOnTokenMap: todo, // TODO
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__token_dynamic_terminal({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Token_Dynamic_Terminal",
    lateralNode_deriveNextLateralOptions: deriveNextLateralOptions__terminal,
    lateralNode_getLateralTokenMap: getLateralTokenMap__terminal,
    token_spreadOnTokenMap: todo, // TODO
    lateralNode_syntax,
  };
}

function deriveNextLateralOptions__noOperation() {}

function deriveNextLateralOptions__terminal() {}

function deriveNextLateralOptions__forward({
  selfSyntaxGraph,
  inheritedBlockBodyGraph,
  selfLateralOptionsResult,
  remainingLayerSyntaxLateralNodes,
}) {
  const [
    nextSyntaxLateralNode,
    ...nextRemainingLayerSyntaxLateralNodes
  ] = remainingLayerSyntaxLateralNodes;
  nextSyntaxLateralNode
    .lateralNode_syntax
    .syntax_deriveLateralOptions({
      inheritedBodyBlockGraph,
      precedingSyntaxGraph: selfSyntaxGraph,
      selfSyntaxLateralNode: nextSyntaxLateralNode,
      precedingLateralOptionsResult: selfLateralOptionsResult,
      remainingLayerSyntaxLateralNodes: nextRemainingLayerSyntaxLateralNodes,
    });
}

export {
  makeSyntaxLateralNode__layer_forward,
  makeSyntaxLateralNode__layer_terminal,
  makeSyntaxLateralNode__program,
  makeSyntaxLateralNode__set_declarations,
  makeSyntaxLateralNode__set_forward,
  makeSyntaxLateralNode__token_forward,
  makeSyntaxLateralNode__token_terminal,
};
