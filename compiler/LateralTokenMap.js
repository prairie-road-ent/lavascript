import {
  _asciiCodes__whitespace_,
  _AsciiMap__glyphCodes_,
  _validSourceGlyphAsciiCodes_,
} from "./Ascii.js";
import { _TokenMapAction__finishLayer_ } from "./TokenMapAction.js";

const _tokenMapColumnTemplate_ = new Uint32Array(
  Object.keys(_AsciiMap__glyphCodes_).length,
);

function getLateralTokenMap__forward({
  lateralOptions,
}) {
  const tokenMapResult = [
    ..._tokenMapColumnTemplate_,
  ];
  _asciiCodes__whitespace_
    .forEach((someWhitespaceAsciiCode) => {
      tokenMapResult[someWhitespaceAsciiCode] = _TokenMapAction__skipGlyph_
        .skipGlyph_getTokenMapActionCode({
          selfTokenMapColumnOffset: 0,
        });
    });
  lateralOptions
    .forEach((someOptionGraph, optionGraphIndex) => {
      someOptionGraph
        .graph_leadingToken
        .graph_syntax
        .token_spreadOnTokenMap({
          tokenMapResult,
          associatedGraph: someOptionGraph,
          associatedIndex: optionGraphIndex,
          selfSyntax: someOptionGraph
            .graph_leadingToken
            .graph_syntax,
          // TODO ???
        });
    });
  return new Uint32Array(tokenMapResult);
}

const _terminalLateralTokenMap_ = getTerminalLateralTokenMap();

function getTerminalLateralTokenMap() {
  const tokenMapResult = [
    ..._tokenMapColumnTemplate_,
  ];
  _validSourceGlyphAsciiCodes_
    .forEach((someValidSourceGlyphAsciiCode) => {
      tokenMapResult[someValidSourceGlyphAsciiCode] =
        _TokenMapAction__finishLayer_
          .finishLayer_getTokenMapActionCode();
    });
  return new Uint32Array(tokenMapResult);
}

function getLateralTokenMap__terminal(
  // { lateralOptions }
) {
  return _terminalLateralTokenMap_;
}

export { getLateralTokenMap__forward, getLateralTokenMap__terminal };
