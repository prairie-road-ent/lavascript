import {
  _TokenMapAction__newToken_,
  _TokenMapAction__nextGlyph_,
  _TokenMapAction__skipGlyph_,
  _tokenMapActions__handleSpreadToken__token_static__nextGlyph_,
  getActionCodeBaseValue,
} from "./TokenMapAction.js";
import {
  _asciiCodes__stringContent_,
  _asciiCodes__validSource_,
  _asciiCodes__whitespace_,
  _AsciiMap__glyphCodes_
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
  _asciiCodes__whitespace_
    .forEach((somePostfixAsciiCode) => {
      spreadState
        .glyphAsciiCode = somePostfixAsciiCode;
      spreadState
        .tokenMapGlyphIndex = spreadState.glyphAsciiCode +
          spreadState.tokenMapColumnOffset;
      // optimistically write skipGlyph codes
      tokenMapResult[spreadState.tokenMapGlyphIndex] =
        _TokenMapAction__skipGlyph_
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
      spreadState
        .tokenMapGlyphIndex = spreadState.glyphAsciiCode +
          spreadState.tokenMapColumnOffset;
      tokenMapResult[spreadState.tokenMapGlyphIndex] = associatedOptionGraph
        .child_getTerminalTokenMapActionCode({
          associatedOptionIndex,
        });
    });
}

function spreadOnTokenMap__dynamic_name({
  selfSyntax,
  tokenMapResult,
  associatedOptionGraph,
  associatedOptionIndex,
}) {
  // TODO
  // what are the terminal codes for a terminal associatedOption.graph_leadingToken (static)? is it all non-name glyphs in validSource set? no, because delimiters are the other static token type, but yes in the case it is a static name. in the case of a delimiter, it is valid though perhaps overly permissive though probably doesnt matter and is simpler to reason about to say all valid source glyphs except the delimiter itself since delimiters can be hugged.if we want to keep things even simpler we can basically map all valid source glyphs and then rely on some downstream lateralTokenMap to handle invalid matched glyphs or slightly more restrictive would be all valid source glyphs minus postfix glyphs. this wouldnt work on dynamic tokens but works on static tokens. dynamic tokens would require a more tailored set (for dynamic names => all valid source minus all valid name or more specically initial name glypphs, for strings it can be all valid source glyphs because strings are symmetrical with matching delimiters, numbers would be all valid source minus digits and hyphen, comments => TODO)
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
  const terminalAsciiCodes = getAssociatedOptionTerminalAsciiCodes({
    associatedOptionGraph,
  });
  terminalAsciiCodes
    .forEach((someTerminalAsciiCode) => {
      tokenMapResult[someTerminalAsciiCode + terminalColumnOffset] =
        _TokenMapAction__newToken_
          .newToken_getTokenMapActionCode({
            associatedOptionIndex,
          });
    });
}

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
    // lazily assign terminal glyph codes for terminal static token. basically target/write all glyphs including (overwrite) postfix glyphs (whitespace) with terminal codes in terminal column even if it doesnt make since. this works because static tokens are deterministic from the parsers view and any syntax errors can be handled downstream
    : _asciiCodes__validSource_;
}

export {
  spreadOnTokenMap__dynamic_name,
  spreadOnTokenMap__dynamic_number,
  spreadOnTokenMap__dynamic_string,
  spreadOnTokenMap__static,
};
