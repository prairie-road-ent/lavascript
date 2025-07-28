import { getLateralTokenMap__forward } from "./LateralTokenMap.js";
import { _null__irrelevant_ } from "./general.js";

function makeSyntaxLateralNode__program({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Program",
    lateralNode_getLateralTokenMap: getLateralTokenMap__forward,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__set({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Set",
    lateralNode_getLateralTokenMap: _null__irrelevant_,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__setElement({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_SetElement",
    lateralNode_getLateralTokenMap: null,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__layer_forward({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Forward",
    lateralNode_getLateralTokenMap: null,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__layer_terminal({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Terminal",
    lateralNode_syntax,
  };
}

export {
  makeSyntaxLateralNode__layer_forward,
  makeSyntaxLateralNode__layer_terminal,
  makeSyntaxLateralNode__program,
  makeSyntaxLateralNode__set,
  makeSyntaxLateralNode_setElement,
};
