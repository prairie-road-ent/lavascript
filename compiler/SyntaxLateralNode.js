import { getLateralTokenMap__forward } from "./LateralTokenMap.js";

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
    lateralNode_getLateralTokenMap: _irrelevanNull_,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__setElement({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_SetElement",
    lateralNode_getLateralTokenMap: todo,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__forward({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Forward",
    lateralNode_getLateralTokenMap: _irrelevantNull_,
    lateralNode_syntax,
  };
}

function makeSyntaxLateralNode__terminal({
  lateralNode_syntax,
}) {
  return {
    __kind: "SyntaxLateralNode_Terminal",
    lateralNode_syntax,
  };
}

export {
  makeSyntaxLateralNode__forward,
  makeSyntaxLateralNode__program,
  makeSyntaxLateralNode__set,
  makeSyntaxLateralNode__terminal,
};
