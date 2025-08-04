import { _null__uninitialized_ } from "./general.js";

const {
  _actionCodeBaseValueOffset_,
  _TokenMapAction__tokenError_,
  _TokenMapAction__skipGlyph_,
  _TokenMapAction__nextGlyph_,
  _TokenMapAction__newToken_,
  _TokenMapAction__startLayer_,
  _TokenMapAction__finishLayer_,
  _tokenMapActions__handleSpreadToken__token_static__nextGlyph_,
  _tokenMapActions__handleSpreadToken__token_static__terminalGlyph_,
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
    makeTokenMapAction__newToken({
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
  const _tokenMapActions__handleSpreadToken__token_static__nextGlyph_ =
    tokenMapActions
      .map((someTokenMapAction) =>
        someTokenMapAction
          .action_handleSpreadToken__token_static__nextGlyph
      );
  const _tokenMapActions__handleSpreadToken__token_static__terminal_ =
    tokenMapActions
      .map((someTokenMapAction) =>
        someTokenMapAction
          .action_handleSpreadToken__token_static__terminal
      );
  const [
    _TokenMapAction__tokenError_,
    _TokenMapAction__skipGlyph_,
    _TokenMapAction__nextGlyph_,
    _TokenMapAction__newToken_,
    _TokenMapAction__finishLayer_,
  ] = tokenMapActions;
  return {
    _actionCodeBaseValueOffset_,
    _TokenMapAction__tokenError_,
    _TokenMapAction__skipGlyph_,
    _TokenMapAction__nextGlyph_,
    _TokenMapAction__newToken_,
    _TokenMapAction__finishLayer_,
    _tokenMapActions__handleSpreadToken__token_static__nextGlyph_,
    _tokenMapActions__handleSpreadToken__token_static__terminalGlyph_,
  };
}

function makeTokenMapAction__tokenError() {
  return {
    __kind: "TokenMapAction_TokenError",
    action_baseValue: 0,
    action_shiftedBaseValue: _null__irrelevant_,
    action_handleSpreadToken__token_static__nextGlyph: null, // TODO
    action_handleSpreadToken__token_static__terminal: null, // TODO
  };
}

function makeTokenMapAction__skipGlyph({
  action_baseValue,
  action_shiftedBaseValue,
}) {
  return {
    __kind: "TokenMapAction_SkipGlyph",
    skipGlyph_getTokenMapActionCode: getSkipGlyphTokenMapActionCode,
    action_baseValue,
    action_shiftedBaseValue,
    action_handleSpreadToken__token_static__nextGlyph: null, // TODO
    action_handleSpreadToken__token_static__terminal: null, // TODO
  };
}

function getSkipGlyphTokenMapActionCode({
  selfTokenMapColumnOffset,
}) {
  return __getTokenMapActionCode({
    shiftedActionBaseValue__:
      _TokenMapAction__skipGlyph_.action_shiftedBaseValue,
    actionData: selfTokenMapColumnOffset,
  });
}

function makeTokenMapAction__skipGlyph({
  action_baseValue,
  action_shiftedBaseValue,
}) {
  return {
    __kind: "TokenMapAction_NextGlyph",
    skipGlyph_getTokenMapActionCode: getNextGlyphTokenMapActionCode,
    action_baseValue,
    action_shiftedBaseValue,
    action_handleSpreadToken__token_static__nextGlyph: null, // TODO
    action_handleSpreadToken__token_static__terminal: null, // TODO
  };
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
    skipGlyph_getTokenMapActionCode: getNewTokenTokenMapActionCode,
    action_baseValue,
    action_shiftedBaseValue,
    action_handleSpreadToken__token_static__nextGlyph: null, // TODO
    action_handleSpreadToken__token_static__terminal: null, // TODO
  };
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
    finishLayer_getTokenMapActionCode: getStartLayerTokenMapActionCode,
    action_baseValue,
    action_shiftedBaseValue,
    action_handleSpreadToken__token_static__nextGlyph: null, // TODO
    action_handleSpreadToken__token_static__terminal: null, // TODO
  };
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
    finishLayer_getTokenMapActionCode: getFinishLayerTokenMapActionCode,
    action_baseValue,
    action_shiftedBaseValue,
    action_handleSpreadToken__token_static__nextGlyph: null, // TODO
    action_handleSpreadToken__token_static__terminal: null, // TODO
  };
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
  _tokenMapActions__handleSpreadToken__token_static__nextGlyph_,
  _tokenMapActions__handleSpreadToken__token_static__terminal_,
  getActionCodeBaseValue,
};
