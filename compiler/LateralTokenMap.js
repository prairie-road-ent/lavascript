import {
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
  // TODO
}

const _terminalLateralTokenMap_ = getTerminalLateralTokenMap();

function getTerminalLateralTokenMap() {
  const tokenMapResult = [..._tokenMapColumnTemplate_];
  _validSourceGlyphAsciiCodes_
    .forEach((someValidSourceGlyphAsciiCode) => {
      tokenMapResult[someValidSourceGlyphAsciiCode] =
        _TokenMapAction__finishLayer_
          .finishLayer_getTokenMapActionCode();
    });
  return new Uint32Array(tokenMapResult);
}

function getLateralTokenMap__terminal() {
  return _terminalLateralTokenMap_;
}

export { getLateralTokenMap__forward, getLateralTokenMap__terminal };
