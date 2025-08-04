import {
  _tokenMapActions__handleSpreadToken__token_static__nextGlyph_,
  _tokenMapActions__handleSpreadToken__token_static__terminal_,
  getActionCodeBaseValue,
} from "./TokenMapAction.js";

function spreadOnTokenMap__static({
  selfSyntax,
  tokenMapResult,
  associatedGraph,
  associatedIndex,
}) {
  const spreadState = {
    glyphIndex: 0,
    glyphAsciiCode: null,
    glyphActionCode: null,
    actionCodeBaseValue: null,
    tokenMapColumnOffset: 0,
    tokenMapGlyphIndex: null,
  };
  while (spreadState.glyphIndex < selfSyntax.static_ascii.length) {
    spreadState
      .glyphAsciiCode = selfSyntax
        .static_ascii[spreadState.glyphIndex]
        .charCodeAt(spreadState.glyphIndex);
    spreadState
      .tokenMapGlyphIndex = spreadState.glyphAsciiCode +
        spreadState.tokenMapColumnOffset;
    spreadState
      .glyphActionCode = lateralTokenMapResult[spreadState.tokenMapGlyphIndex];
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
  const terminalAsciiCodes = associatedOption.graph_lateralOptions.length > 0
    ? associatedOption
      .graph_lateralOptions
      .reduce((
        terminalAsciiCodesResult,
        someFollowingOption,
      ) => {
        someFollowingOption
          .graph_leadingToken
          .graph_syntax
          .token_pushInitialAsciiCodes({
            terminalAsciiCodesResult,
            selfSyntax: someFollowingOption
              .graph_leadingToken
              .graph_syntax,
          });
      }, [])
    : [todo];
  terminalAsciiCodes
    .forEach((someTerminalAsciiCode) => {
      spreadState
        .glyphAsciiCode = someTerminalAsciiCode;
      spreadState
        .tokenMapGlyphIndex = spreadState.glyphAsciiCode +
          spreadState.tokenMapColumnOffset;
      spreadState
        .glyphActionCode = tokenMapResult[spreadState.tokenMapGlyphIndex];
      spreadState
        .actionCodeBaseValue = getActionCodeBaseValue(
          spreadState.glyphActionCode,
        );
      _tokenMapActions__handleSpreadToken__token_static__terminalGlyph_
        [spreadState.actionCodeBaseValue](
          spreadState,
          tokenMapResult,
          associatedOption,
          associatedOptionIndex,
        );
    });
}

function spreadOnTokenMap__dynamic({
  selfSyntax,
  tokenMapResult,
  associatedGraph,
  associatedIndex,
}) {
	// TODO
}

export { spreadOnTokenMap__static, spreadOnTokenMap__dynamic }
//spreadOnTokenMap takes in a graph which as self syntax which is to be spread and then depending on the contextlateralOptions which inform spread terminals or its the last part in a layer and thus terminal glyphs are configured with finishLayer action
//
//prefixGlyphs are likely irrelevant for many graph options but its easier to just include them for now. prefixGlyphs really matter in the case that the preceding option graph doesnt link to them. put differently it matters in the case when going from a terminal graph to the next option because terminal options are unaware of whattheir next valid options are and so postfix glyphs cannot be leveraged for disambiguating next. there are a lot of cases where postfix glyphs match the prefix glyphsof the next option in which case the prefix glyphs are irrelevant. really not a great api, but i dont know believe it or not im lazy. i dont know i should probably tailor each case so i know when prefix is meaningful and not... prefixGlyphs have to be the same / are shared across the entire set of lateral options... to simplify things prefix glyphs should always be the same reserved set (tab, space, newline, ...)... when postfix glyphs are a thing then they should also be reserved and probably the same as the reserved prefix set. for terminal options the set of glyphs should probably be the same as the reserved set used in both prefix and postfix. so the questions should be, is the prefix set always the same? is the postfix set always the same when a thing? if true for both, then can the prefix and postfix be the same? is the terminal set always the same? if so can it be the same set used by prefix and postfix? or even yet do all three have to be the same? is there room for divergence?lets just say for simplicity and the sake of creating momentum that all three (prefix, postfix, terminal) have to use the same reserved glyph set everytimeand its likely that they have to be the same or else things would probably break. actually the terminal set needs to at least include all of the reserved set plus probably all valid glyphs except the ones that can be in self...this is necessary to preserve terminal encapsulation, so its reserved set plus valid source glpyhs that arent valid within terminals self??? the terminal glyph configuration is tricky it must include the reserved set plus glyphs that could be used immediately after...what those characters that can be used immediately after is the tricky bit, are names (both model, and function or data) ever followed by another name? most layer terminals are closing delimiters, so is there a case where a closing delimiter can be followed immediately by another delimiter? yes, from static dependencies to runtime dependencies. when can terminal options be immediately followed by another option? function invocation (name followed by  open paren), static dependencies to runtime dependencies, declaration names by a whole bunch of things,
//
//
//static_forward
//	tokenMapResult
//	staticAscii
//	nextLateralOptions
//
//static_terminal
//	tokenMapResult
//	staticAscii
//	terminalGlyphs
//	terminalActionCode: finishLayer
//
//dynamic_forward
//	tokenMapResult
//	prefixGlyphs
//	initialGlyphs
//	bodyGlyphs
//	postfixGlyphs
//	nextLateralOptions
//
//dynamic_terminal
//	tokenMapResult
//	prefixGlyphs
//	initialGlyphs
//	bodyGlyphs
//	postfixGlyphs
//	terminalGlyphs
//	terminalActionCode: finishLayer
//
//
//
//
