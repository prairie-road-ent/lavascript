import { _null__irrelevant_, _null__uninitialized_ } from "./general.js";
import { _tokenMapColumnTemplate_ } from "./LateralTokenMap.js";
import { resetTokenParseState, updateParseState } from "./parseProgram.js";

const {
  _actionCodeBaseValueOffset_,
  _TokenMapAction__tokenError_,
  _TokenMapAction__skipGlyph_,
  _TokenMapAction__nextGlyph_,
  _TokenMapAction__newToken_,
  _TokenMapAction__startLayer_,
  _TokenMapAction__finishLayer_,
  _tokenMapActions__handleParseMatch_,
  _tokenMapActions__handleSpreadToken__token_static__nextGlyph_,
} = getTokenMapActionConstants();

function getTokenMapActionConstants() {
  const actionCodeBitSize = 32;
  const actionCodeBaseValueBitSize = 4;
  const _actionCodeBaseValueOffset_ = actionCodeBitSize -
    actionCodeBaseValueBitSize;
  const tokenMapActions = [
    makeTokenMapAction__tokenError(),
    makeTokenMapAction__skipGlyph({
      action_baseValue: 1,
      action_shiftedBaseValue: _null__uninitialized_,
    }),
    makeTokenMapAction__nextGlyph({
      action_baseValue: 2,
      action_shiftedBaseValue: _null__uninitialized_,
    }),
    makeTokenMapAction__newToken({
      action_baseValue: 3,
      action_shiftedBaseValue: _null__uninitialized_,
    }),
    makeTokenMapAction__startLayer({
      action_baseValue: 4,
      action_shiftedBaseValue: _null__uninitialized_,
    }),
    makeTokenMapAction__finishLayer({
      action_baseValue: 5,
      action_shiftedBaseValue: _null__uninitialized_,
    }),
  ];
  tokenMapActions
    .slice(1)
    .forEach((someTokenMapAction) => {
      someTokenMapAction
        .action_shiftedBaseValue = getShiftedBaseValue({
          actionCodeBaseValueOffset: _actionCodeBaseValueOffset_,
          actionBaseValue: someTokenMapAction
            .action_baseValue,
        });
    });
  const _tokenMapActions__handleParseMatch_ = tokenMapActions
    .map((someTokenMapAction) =>
      someTokenMapAction
        .action_handleParseMatch
    );
  const _tokenMapActions__handleSpreadToken__token_static__nextGlyph_ =
    tokenMapActions
      .map((someTokenMapAction) =>
        someTokenMapAction
          .action_handleSpreadToken__token_static__nextGlyph
      );
  const [
    _TokenMapAction__tokenError_,
    _TokenMapAction__skipGlyph_,
    _TokenMapAction__nextGlyph_,
    _TokenMapAction__newToken_,
    _TokenMapAction__startLayer_,
    _TokenMapAction__finishLayer_,
  ] = tokenMapActions;
  return {
    _actionCodeBaseValueOffset_,
    _TokenMapAction__tokenError_,
    _TokenMapAction__skipGlyph_,
    _TokenMapAction__nextGlyph_,
    _TokenMapAction__newToken_,
    _TokenMapAction__startLayer_,
    _TokenMapAction__finishLayer_,
    _tokenMapActions__handleParseMatch_,
    _tokenMapActions__handleSpreadToken__token_static__nextGlyph_,
  };
}

function getShiftedBaseValue({
  actionCodeBaseValueOffset,
  actionBaseValue,
}) {
  return actionBaseValue << actionCodeBaseValueOffset;
}

function makeTokenMapAction__tokenError() {
  return {
    __kind: "TokenMapAction_TokenError",
    action_handleParseMatch: handleParseMatch__tokenError,
    action_handleSpreadToken__token_static__nextGlyph:
      handleSpreadToken__token_static__nextGlyph__encodeNextGlyphActionInNewColumn,
    action_baseValue: 0,
    action_shiftedBaseValue: _null__irrelevant_,
  };
}

function handleParseMatch__tokenError(spreadState) {
  throw "token error";
}

function makeTokenMapAction__skipGlyph({
  action_baseValue,
  action_shiftedBaseValue,
}) {
  return {
    __kind: "TokenMapAction_SkipGlyph",
    action_handleParseMatch: handleParseMatch__skipGlyph,
    action_handleSpreadToken__token_static__nextGlyph:
      handleSpreadToken__token_static__nextGlyph__setNextTokenMapColumnOffset,
    skipGlyph_getTokenMapActionCode: getSkipGlyphTokenMapActionCode,
    action_baseValue,
    action_shiftedBaseValue,
  };
}

function handleParseMatch__skipGlyph(
  parseState,
) {
  parseState
    .tokenMapColumnOffset = getActionCodeData(
      parseState.tokenMapActionCode,
    );
}

function getSkipGlyphTokenMapActionCode({
  selfTokenMapColumnOffset,
}) {
  return __getTokenMapActionCode({
    shiftedActionBaseValue__: _TokenMapAction__skipGlyph_
      .action_shiftedBaseValue,
    actionData: selfTokenMapColumnOffset,
  });
}

function makeTokenMapAction__nextGlyph({
  action_baseValue,
  action_shiftedBaseValue,
}) {
  return {
    __kind: "TokenMapAction_NextGlyph",
    action_handleParseMatch: handleParseMatch__nextGlyph,
    action_handleSpreadToken__token_static__nextGlyph:
      handleSpreadToken__token_static__nextGlyph__setNextTokenMapColumnOffset,
    nextGlyph_getTokenMapActionCode: getNextGlyphTokenMapActionCode,
    action_baseValue,
    action_shiftedBaseValue,
  };
}

function handleParseMatch__nextGlyph(
  parseState,
) {
  parseState
    .tokenMapColumnOffset = getActionCodeData(
      parseState.tokenMapActionCode,
    );
  parseState
    .tokenAsciiCodes
    .push(parseState.moduleByteAsciiCode);
}

function getNextGlyphTokenMapActionCode({
  nextGlyphTokenMapColumnOffset,
}) {
  return __getTokenMapActionCode({
    shiftedActionBaseValue__:
      _TokenMapAction__nextGlyph_.action_shiftedBaseValue,
    actionData: nextGlyphTokenMapColumnOffset,
  });
}

function makeTokenMapAction__newToken({
  action_baseValue,
  action_shiftedBaseValue,
}) {
  return {
    __kind: "TokenMapAction_NewToken",
    action_handleParseMatch: handleParseMatch__newToken,
    action_handleSpreadToken__token_static__nextGlyph:
      handleSpreadToken__token_static__nextGlyph__error,
    newToken_getTokenMapActionCode: getNewTokenTokenMapActionCode,
    action_baseValue,
    action_shiftedBaseValue,
  };
}

function handleParseMatch__newToken(
  parseState,
) {
  parseState
    .currentGraph = parseState
      .currentGraph
      .graph_lateralOptions[
        getActionCodeData(
          parseState.tokenMapActionCode,
        )
      ];
  // TODO handle new token
  parseState
    .currentBaseGraph
    .graph_syntax
    .base_handleNewToken(parseState);
  ///
  resetTokenParseState(parseState);
  updateParseState(parseState);
}

function getNewTokenTokenMapActionCode({
  associatedOptionIndex,
}) {
  return __getTokenMapActionCode({
    shiftedActionBaseValue__:
      _TokenMapAction__newToken_.action_shiftedBaseValue,
    actionData: associatedOptionIndex,
  });
}

function makeTokenMapAction__startLayer({
  action_baseValue,
  action_shiftedBaseValue,
}) {
  return {
    __kind: "TokenMapAction_StartLayer",
    action_handleParseMatch: handleParseMatch__startLayer,
    action_handleSpreadToken__token_static__nextGlyph:
      handleSpreadToken__token_static__nextGlyph__error,
    startLayer_getTokenMapActionCode: getStartLayerTokenMapActionCode,
    action_baseValue,
    action_shiftedBaseValue,
  };
}

function handleParseMatch__startLayer(
  parseState,
) {
  parseState
    .baseGraphStack
    .push(parseState.currentBaseGraph);
  parseState
    .currentBaseGraph = parseState
      .currentGraph
      .graph_lateralOptions[
        getActionCodeData(
          parseState
            .tokenMapActionCode,
        )
      ];
  // TODO initialize syntax node result
  parseState
    .syntaxNodeResultStack
    .push(
      parseState
        .currentSyntaxNodeResult,
    );
  parseState
    .currentSyntaxNodeResult = parseState
      .currentBaseGraph
      .graph_syntax
      .base_initializeSyntaxNodeResult(
        parseState,
      );
  ///
  parseState
    .currentGraph = parseState
      .currentBaseGraph
      .layer_entryToken;
  resetTokenParseState(parseState);
  updateParseState(parseState);
}

function getStartLayerTokenMapActionCode({
  associatedOptionIndex,
}) {
  return __getTokenMapActionCode({
    shiftedActionBaseValue__:
      _TokenMapAction__startLayer_.action_shiftedBaseValue,
    actionData: associatedOptionIndex,
  });
}

function makeTokenMapAction__finishLayer({
  action_baseValue,
  action_shiftedBaseValue,
}) {
  return {
    __kind: "TokenMapAction_FinishLayer",
    action_handleParseMatch: handleParseMatch__finishLayer,
    action_handleSpreadToken__token_static__nextGlyph:
      handleSpreadToken__token_static__nextGlyph__error,
    finishLayer_getTokenMapActionCode: getFinishLayerTokenMapActionCode,
    action_baseValue,
    action_shiftedBaseValue,
  };
}

function handleParseMatch__finishLayer(
  parseState,
) {
  parseState
    .currentGraph = parseState
      .currentBaseGraph
      .layer_return;
  parseState
    .currentBaseGraph = parseState
      .baseGraphStack
      .pop();
  // TODO submit base parse result
  const baseSyntaxNodeResult = parseState
    .syntaxNodeResultStack
    .pop();
  parseState
    .currentBaseGraph
    .graph_syntax
    .base_handleNewSyntaxNode(
      baseSyntaxNodeResult,
      parseState
        .currentSyntaxNodeResult,
    );
  parseState
    .currentSyntaxNodeResult = baseSyntaxNodeResult;
  ///
  resetTokenParseState(parseState);
  updateParseState(parseState);
}

function getFinishLayerTokenMapActionCode() {
  return __getTokenMapActionCode({
    shiftedActionBaseValue__:
      _TokenMapAction__finishLayer_.action_shiftedBaseValue,
    actionData: 0,
  });
}

function __getTokenMapActionCode({
  shiftedActionBaseValue__,
  actionData,
}) {
  return shiftedActionBaseValue__ | actionData;
}

function handleSpreadToken__token_static__nextGlyph__encodeNextGlyphActionInNewColumn(
  spreadState,
  tokenMapResult,
) {
  spreadState
    .tokenMapColumnOffset = tokenMapResult.length;
  tokenMapResult
    .push(..._tokenMapColumnTemplate_);
  tokenMapResult[spreadState.tokenMapGlyphIndex] = _TokenMapAction__nextGlyph_
    .nextGlyph_getTokenMapActionCode({
      nextGlyphTokenMapColumnOffset: spreadState
        .tokenMapColumnOffset,
    });
}

function handleSpreadToken__token_static__nextGlyph__setNextTokenMapColumnOffset(
  spreadState,
) {
  spreadState
    .tokenMapColumnOffset = getActionCodeData(
      spreadState.glyphActionCode,
    );
}

function handleSpreadToken__token_static__nextGlyph__error() {
  throw "handleSpreadToken__token_static__nextGlyph__error";
}

function getActionCodeBaseValue(actionCode) {
  return actionCode >> _actionCodeBaseValueOffset_;
}

function getActionCodeData(actionCode) {
  return actionCode & ((1 << _actionCodeBaseValueOffset_) - 1);
}

export {
  _TokenMapAction__finishLayer_,
  _TokenMapAction__newToken_,
  _TokenMapAction__skipGlyph_,
  _TokenMapAction__startLayer_,
  _tokenMapActions__handleParseMatch_,
  _tokenMapActions__handleSpreadToken__token_static__nextGlyph_,
  getActionCodeBaseValue,
};
