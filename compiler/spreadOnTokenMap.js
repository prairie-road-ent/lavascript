import {
  _TokenMapAction__newToken_,
  _TokenMapAction__nextGlyph_,
  _TokenMapAction__skipGlyph_,
  _tokenMapActions__handleSpreadToken__token_static__nextGlyph_,
  getActionCodeBaseValue,
} from "./TokenMapAction.js";
import {
  _asciiCodes__explicitValidSource_,
  _asciiCodes__stringContent_,
  _asciiCodes__whitespace_,
  _AsciiMap__glyphCodes_,
} from "./Ascii.js";
import { _tokenMapColumnTemplate_ } from "./LateralTokenMap.js";

function spreadOnTokenMap__static({
  selfSyntax,
  tokenMapResult,
  associatedOptionGraph,
  associatedOptionIndex,
}) {
  const spreadState = {
    glyphIndex: 0,
    glyphAsciiCode: null,
    glyphActionCode: null,
    actionCodeBaseValue: null,
    tokenMapColumnOffset: 0,
    tokenMapGlyphIndex: null,
  };
  while (spreadState.glyphIndex < selfSyntax.static_asciiString.length) {
    spreadState
      .glyphAsciiCode = selfSyntax
        .static_asciiString
        .charCodeAt(spreadState.glyphIndex);
    spreadState
      .tokenMapGlyphIndex = spreadState.glyphAsciiCode +
        spreadState.tokenMapColumnOffset;
    spreadState
      .glyphActionCode = tokenMapResult[spreadState.tokenMapGlyphIndex];
    spreadState
      .actionCodeBaseValue = getActionCodeBaseValue(
        spreadState.glyphActionCode,
      );
    _tokenMapActions__handleSpreadToken__token_static__nextGlyph_
      [spreadState.actionCodeBaseValue](
        spreadState,
        tokenMapResult,
      );
    spreadState
      .glyphIndex = spreadState.glyphIndex + 1;
  }
  const initialPostfixTokenMapColumnOffset = spreadState
    .tokenMapColumnOffset;
  spreadState
    .tokenMapColumnOffset = tokenMapResult.length;
  tokenMapResult
    .push(..._tokenMapColumnTemplate_);
  _asciiCodes__whitespace_
    .forEach((somePostfixAsciiCode) => {
      spreadState
        .glyphAsciiCode = somePostfixAsciiCode;
      // optimistically write skipGlyph codes
      tokenMapResult[
        spreadState.glyphAsciiCode + initialPostfixTokenMapColumnOffset
      ] = _TokenMapAction__skipGlyph_
        .skipGlyph_getTokenMapActionCode({
          selfTokenMapColumnOffset: initialPostfixTokenMapColumnOffset,
        });
      tokenMapResult[
        spreadState.glyphAsciiCode + spreadState.tokenMapColumnOffset
      ] = _TokenMapAction__skipGlyph_
        .skipGlyph_getTokenMapActionCode({
          selfTokenMapColumnOffset: spreadState
            .tokenMapColumnOffset,
        });
    });
  const terminalAsciiCodes = getAssociatedOptionTerminalAsciiCodes({
    associatedOptionGraph,
  });
  terminalAsciiCodes
    .forEach((someTerminalAsciiCode) => {
      spreadState
        .glyphAsciiCode = someTerminalAsciiCode;
      // NOTE in future may need to handle/support case where one static token completely traces another sttaic token and as such not optimistically write terminal codes in initialPostfixTokenMapColumn
      tokenMapResult[
        spreadState.glyphAsciiCode + initialPostfixTokenMapColumnOffset
      ] = associatedOptionGraph
        .child_getTerminalTokenMapActionCode({
          associatedOptionIndex,
        });
      tokenMapResult[
        spreadState.glyphAsciiCode + spreadState.tokenMapColumnOffset
      ] = associatedOptionGraph
        .child_getTerminalTokenMapActionCode({
          associatedOptionIndex,
        });
    });
}

function spreadOnTokenMap__aggragation_dataFunctionName({
  tokenMapResult,
  selfAggragation,
}) {
  const bodyLoopTokenMapColumnOffset = tokenMapResult.length;
  tokenMapResult
    .push(..._tokenMapColumnTemplate_);
  const terminalTokenMapColumnOffset = tokenMapResult.length;
  tokenMapResult
    .push(..._tokenMapColumnTemplate_);
  _asciiCodes__whitespace_
    .forEach((somePostfixCode) => {
      selfAggragation
        .aggragation_terminalActionCodes[somePostfixCode] =
          _TokenMapAction__skipGlyph_
            .skipGlyph_getTokenMapActionCode({
              selfTokenMapColumnOffset: terminalTokenMapColumnOffset,
            });
    });
  selfAggragation
    .aggragation_terminalActionCodes
    .forEach((someTerminalCode, terminalCodeIndex) => {
      tokenMapResult[terminalCodeIndex + bodyLoopTokenMapColumnOffset] =
        someTerminalCode;
      tokenMapResult[terminalCodeIndex + terminalTokenMapColumnOffset] =
        someTerminalCode;
    });
  selfAggragation
    .aggragation_bodyAsciiCodes
    .forEach((someBodyAsciiCode) => {
      tokenMapResult[someBodyAsciiCode + bodyLoopTokenMapColumnOffset] =
        _TokenMapAction__nextGlyph_
          .nextGlyph_getTokenMapActionCode({
            nextGlyphTokenMapColumnOffset: bodyLoopTokenMapColumnOffset,
          });
    });
  const spreadState = {
    glyphAsciiCode: null,
    glyphActionCode: null,
    actionCodeBaseValue: null,
    tokenMapColumnOffset: 0,
    tokenMapGlyphIndex: null,
    staticTerminalColumn: false,
  };
  selfAggragation
    .aggragation_initialAsciiCodes
    .forEach((someInitialAsciiCode) => {
      spreadState
        .glyphAsciiCode = someInitialAsciiCode;
      spreadState
        .tokenMapGlyphIndex = spreadState.glyphAsciiCode +
          spreadState.tokenMapColumnOffset;
      spreadState
        .glyphActionCode = tokenMapResult[spreadState.tokenMapGlyphIndex];
      spreadState
        .actionCodeBaseValue = getActionCodeBaseValue(
          spreadState.glyphActionCode,
        );
      if (
        spreadState.actionCodeBaseValue ===
          _TokenMapAction__nextGlyph_.action_baseValue
      ) {
        traceToken__dataFunctionName({
          selfAggragation,
          tokenMapResult,
          spreadState,
          bodyLoopTokenMapColumnOffset,
        });
      } else {
        tokenMapResult[spreadState.glyphAsciiCode] = _TokenMapAction__nextGlyph_
          .nextGlyph_getTokenMapActionCode({
            nextGlyphTokenMapColumnOffset: bodyLoopTokenMapColumnOffset,
          });
      }
    });
}

function traceToken__dataFunctionName({
  selfAggragation,
  tokenMapResult,
  spreadState,
  bodyLoopTokenMapColumnOffset,
}) {
  spreadState
    .tokenMapColumnOffset = getActionCodeData(spreadState.glyphActionCode);
  for (let someWhitespaceCode of _asciiCodes__whitespace_) {
    spreadState
      .glyphAsciiCode = someWhitespaceCode;
    spreadState
      .tokenMapGlyphIndex = spreadState.glyphAsciiCode +
        spreadState.tokenMapColumnOffset;
    spreadState
      .glyphActionCode = tokenMapResult[spreadState.tokenMapGlyphIndex];
    spreadState
      .actionCodeBaseValue = getActionCodeBaseValue(
        spreadState.glyphActionCode,
      );
    if (spreadState.actionCodeBaseValue === _TokenMapAction_.__skipGlyph__) {
      spreadState.staticTerminalColumn = true;
      break;
    } else if (
      spreadState.actionCodeBaseValue ===
        _TokenMapAcion_.__tokenError__.action_baseValue
    ) {
      spreadState.staticTerminalColumn = false;
      break;
    } else {
      throw "invalid path: traceToken__dataFunctionName";
    }
  }
  if (false === spreadState.staticTerminalColumn) {
    selfAggragation
      .aggragation_terminalActionCodes
      .forEach((someTerminalActionCode, terminalCode) => {
        spreadState
          .glyphAsciiCode = terminalCode;
        spreadState
          .tokenMapGlyphIndex = spreadState.glyphAsciiCode +
            spreadState.tokenMapColumnOffset;
        spreadState
          .glyphActionCode = tokenMapResult[spreadState.tokenMapGlyphIndex];
        spreadState
          .actionCodeBaseValue = getActionCodeBaseValue(
            spreadState.glyphActionCode,
          );
        if (
          spreadState.actionCodeBaseValue ===
            _TokenMapAction__tokenError_.action_baseValue
        ) {
          tokenMapResult[spreadState.tokenMapGlyphIndex] =
            someTerminalActionCode;
        }
      });
  }
  selfAggragation
    .aggragation_bodyAsciiCodes
    .forEach((someBodyAsciiCode) => {
      spreadState
        .glyphAsciiCode = someBodyAsciiCode;
      spreadState
        .tokenMapGlyphIndex = spreadState.glyphAsciiCode +
          spreadState.tokenMapColumnOffset;
      spreadState
        .glyphActionCode = tokenMapResult[spreadState.tokenMapGlyphIndex];
      spreadState
        .actionCodeBaseValue = getActionCodeBaseValue(
          spreadState.glyphActionCode,
        );
      if (
        _TokenMapAction__nextGlyph_.action_baseValue ===
          spreadState.actionCodeBaseValue
      ) {
        traceToken__dataFunctionName({
          selfAggragation,
          tokenMapResult,
          spreadState,
          bodyLoopTokenMapColumnOffset,
        });
      } else if (
        _TokenMapAction__tokenError_.action_baseValue ===
          spreadState.actionCodeBaseValue
      ) {
        // is this correct (has in only encode on tokenError or are there cases where i need to overwrite preexisting action)
        tokenMapResult[spreadState.tokenMapGlyphIndex] =
          _TokenMapAction__nextGlyph_.nextGlyph_getTokenMapAction({
            nextGlyphTokenMapColumnOffset: bodyLoopTokenMapColumnOffset,
          });
      } else {
        throw "invalid path: traceToken__dataFunctionName (ii)";
      }
    });
}

function spreadOnTokenMap__dynamic_name_model() {
  // TODO
}

function spreadOnTokenMap__dynamic_number({
  selfSyntax,
  tokenMapResult,
  associatedOptionGraph,
  associatedOptionIndex,
}) {
  // TODO
}

function spreadOnTokenMap__dynamic_string({
  selfSyntax,
  tokenMapResult,
  associatedOptionGraph,
  associatedOptionIndex,
}) {
  const stringContentColumnOffset = tokenMapResult.length;
  tokenMapResult
    .push(..._tokenMapColumnTemplate_);
  const escapedStringContentColumnOffset = tokenMapResult.length;
  tokenMapResult
    .push(..._tokenMapColumnTemplate_);
  const terminalColumnOffset = tokenMapResult.length;
  tokenMapResult
    .push(..._tokenMapColumnTemplate_);
  tokenMapResult[selfSyntax.string_delimiterAsciiCode] =
    _TokenMapAction__nextGlyph_
      .nextGlyph_getTokenMapActionCode({
        nextGlyphTokenMapColumnOffset: stringContentColumnOffset,
      });
  _asciiCodes__stringContent_
    .forEach((someStringContentAsciiCode) => {
      tokenMapResult[someStringContentAsciiCode + stringContentColumnOffset] =
        _TokenMapAction__nextGlyph_
          .nextGlyph_getTokenMapActionCode({
            nextGlyphTokenMapColumnOffset: stringContentColumnOffset,
          });
      tokenMapResult[
        someStringContentAsciiCode + escapedStringContentColumnOffset
      ] = _TokenMapAction__nextGlyph_
        .nextGlyph_getTokenMapActionCode({
          nextGlyphTokenMapColumnOffset: stringContentColumnOffset,
        });
    });
  tokenMapResult[
    _AsciiMap__glyphCodes_.__backwardSlash__ + stringContentColumnOffset
  ] = _TokenMapAction__nextGlyph_
    .nextGlyph_getTokenMapActionCode({
      nextGlyphTokenMapColumnOffset: escapedStringContentColumnOffset,
    });
  // probably incorrect to have backwardSlash escape itself in escapedColumn
  //  tokenMapResult[
  //    _AsciiMap__glyphCodes_.__backwardSlash__ + escapedStringContentColumnOffset
  //  ] = _TokenMapAction__nextGlyph_
  //    .nextGlyph_getTokenMapActionCode({
  //      nextGlyphTokenMapColumnOffset: escapedStringColumnOffset,
  //    });
  tokenMapResult[
    selfSyntax.string_delimiterAsciiCode + stringContentColumnOffset
  ] = _TokenMapAction__nextGlyph_
    .nextGlyph_getTokenMapActionCode({
      nextGlyphTokenMapColumnOffset: terminalColumnOffset,
    });
  _asciiCodes__whitespace_
    .forEach((somePostfixAsciiCode) => {
      // optimistically write skipGlyph codes
      tokenMapResult[
        somePostfixAsciiCode + terminalColumnOffset
      ] = _TokenMapAction__skipGlyph_
        .skipGlyph_getTokenMapActionCode({
          selfTokenMapColumnOffset: terminalColumnOffset
        });
    });
  const terminalAsciiCodes = getAssociatedOptionTerminalAsciiCodes({
    associatedOptionGraph,
  });
  terminalAsciiCodes
    .forEach((someTerminalAsciiCode) => {
      tokenMapResult[someTerminalAsciiCode + terminalColumnOffset] =
        associatedOptionGraph
          .child_getTerminalTokenMapActionCode({
            associatedOptionIndex,
          });
    });
}

function spreadOnTokenMap__noOperation() {}

function getAssociatedOptionTerminalAsciiCodes({
  associatedOptionGraph,
}) {
  return 0 < associatedOptionGraph.graph_lateralOptions.length
    ? associatedOptionGraph
      .graph_lateralOptions
      .reduce((
        terminalAsciiCodesResult,
        someFollowingGraph,
      ) => {
        someFollowingGraph
          .child_leadingToken
          .graph_syntax
          .token_pushInitialAsciiCodes({
            terminalAsciiCodesResult,
            selfSyntax: someFollowingGraph
              .child_leadingToken
              .graph_syntax,
          });
        return terminalAsciiCodesResult;
      }, [])
    // lazily assign terminal glyph codes for terminal token. basically target/write all glyphs besides  postfix glyphs (whitespace) with terminal codes in terminal column even if it doesnt make since. this works because static tokens are deterministic from the parsers view and any syntax errors can be handled downstream
    : _asciiCodes__explicitValidSource_;
}

export {
  getAssociatedOptionTerminalAsciiCodes,
  spreadOnTokenMap__aggragation_dataFunctionName,
  spreadOnTokenMap__dynamic_name_model,
  spreadOnTokenMap__dynamic_number,
  spreadOnTokenMap__dynamic_string,
  spreadOnTokenMap__noOperation,
  spreadOnTokenMap__static,
};
