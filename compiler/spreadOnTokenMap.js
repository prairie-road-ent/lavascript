import {
  _TokenMapAction__skipGlyph_,
  _tokenMapActions__handleSpreadToken__token_static__nextGlyph_,
  getActionCodeBaseValue,
} from "./TokenMapAction.js";
import {
  _asciiCodes__validSource_,
  _asciiCodes__whitespace_,
} from "./Ascii.js";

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
  const terminalAsciiCodes =
    0 < associatedOptionGraph.graph_lateralOptions.length
      ? associatedOptionGraph
        .graph_lateralOptions
        .reduce((
          terminalAsciiCodesResult,
          someFollowingGraph,
        ) => {
          someFollowingGraph
            .graph_leadingToken
            .graph_syntax
            .token_pushInitialAsciiCodes({
              terminalAsciiCodesResult,
              selfSyntax: someFollowingGraph
                .graph_leadingToken
                .graph_syntax,
            });
        }, [])
      // lazily assign terminal glyph codes for terminal static token. basically target/write all glyphs including (overwrite) postfix glyphs (whitespace) with terminal codes in terminal column even if it doesnt make since. this works because static tokens are deterministic from the parsers view and any syntax errors can be handled downstream
      : _asciiCodes__validSource_;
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
  // TODO
}

export {
  spreadOnTokenMap__dynamic_name,
  spreadOnTokenMap__dynamic_number,
  spreadOnTokenMap__dynamic_string,
  spreadOnTokenMap__static,
};
//spreadOnTokenMap takes in a graph which as self syntax which is to be spread and then depending on the contextlateralOptions which inform spread terminals or its the last part in a layer and thus terminal glyphs are configured with finishLayer action
//
//prefixGlyphs are likely irrelevant for many graph options but its easier to just include them for now. prefixGlyphs really matter in the case that the preceding option graph doesnt link to them. put differently it matters in the case when going from a terminal graph to the next option because terminal options are unaware of whattheir next valid options are and so postfix glyphs cannot be leveraged for disambiguating next. there are a lot of cases where postfix glyphs match the prefix glyphsof the next option in which case the prefix glyphs are irrelevant. really not a great api, but i dont know believe it or not im lazy. i dont know i should probably tailor each case so i know when prefix is meaningful and not... prefixGlyphs have to be the same / are shared across the entire set of lateral options... to simplify things prefix glyphs should always be the same reserved set (tab, space, newline, ...)... when postfix glyphs are a thing then they should also be reserved and probably the same as the reserved prefix set. for terminal options the set of glyphs should probably be the same as the reserved set used in both prefix and postfix. so the questions should be, is the prefix set always the same? is the postfix set always the same when a thing? if true for both, then can the prefix and postfix be the same? is the terminal set always the same? if so can it be the same set used by prefix and postfix? or even yet do all three have to be the same? is there room for divergence?lets just say for simplicity and the sake of creating momentum that all three (prefix, postfix, terminal) have to use the same reserved glyph set everytimeand its likely that they have to be the same or else things would probably break. actually the terminal set needs to at least include all of the reserved set plus probably all valid glyphs except the ones that can be in self...this is necessary to preserve terminal encapsulation, so its reserved set plus valid source glpyhs that arent valid within terminals self??? the terminal glyph configuration is tricky it must include the reserved set plus glyphs that could be used immediately after...what those characters that can be used immediately after is the tricky bit, are names (both model, and function or data) ever followed by another name? most layer terminals are closing delimiters, so is there a case where a closing delimiter can be followed immediately by another delimiter? yes, from static dependencies to runtime dependencies. when can terminal options be immediately followed by another option? function invocation (name followed by  open paren), static dependencies to runtime dependencies, declaration names by a whole bunch of things,
