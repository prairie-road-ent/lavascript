import {
  _asciiCodes__bodyAsciiCodes_name_,
  _asciiCodes__initialAsciiCodes_name_dataFunction_,
  _asciiCodes__validSource_,
  _asciiCodes__whitespace_,
  _AsciiMap__glyphCodes_,
} from "./Ascii.js";
import {
  _TokenMapAction__finishLayer_,
  _TokenMapAction__skipGlyph_,
  _TokenMapAction__tokenError_,
  getActionCodeBaseValue,
} from "./TokenMapAction.js";
import {
  getAssociatedOptionTerminalAsciiCodes,
  spreadOnTokenMap__aggragation_dataFunctionName,
  spreadOnTokenMap__noOperation,
} from "./spreadOnTokenMap.js";
import { _SyntaxMap__dynamicTokens_ } from "./Syntax.js";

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
  const {
    normalLateralOptionEntries,
    dataFunctionNameTokenAggragation,
  } = lateralOptions
    .reduce(
      (lateralOptionGroupsResult, someLateralOption, lateralOptionIndex) => {
        if (
          someLateralOption.graph_syntax.syntax_key ===
            _SyntaxMap__dynamicTokens_.__name_dataFunction__.syntax_key
        ) {
          lateralOptionGroupsResult
            .dataFunctionNameTokenAggragation
            .aggragation_spreadOnTokenMap =
              spreadOnTokenMap__aggragation_dataFunctionName;
          const optionTerminalCodes = getAssociatedOptionTerminalAsciiCodes({
            associatedOptionGraph: someLateralOption,
          });
          optionTerminalCodes
            .forEach((someOptionTerminalCode) => {
              const existingActionCode = lateralOptionGroupsResult
                .dataFunctionNameTokenAggragation
                .aggragation_terminalActionCodes[someOptionTerminalCode];
              const existingActionCodeBaseValue = getActionCodeBaseValue(
                existingActionCode,
              );
              if (
                _TokenMapAction__tokenError_.action_baseValue ===
                  existingActionCodeBaseValue ||
                _TokenMapAction__finishLayer_.action_baseValue ===
                  existingActionCodeBaseValue
              ) {
                lateralOptionGroupsResult
                  .dataFunctionNameTokenAggragation
                  .aggragation_terminalActionCodes[someOptionTerminalCode] =
                    someLateralOption
                      .child_getTerminalTokenMapActionCode({
                        associatedOptionIndex: lateralOptionIndex,
                      });
              }
            });
        } else {
          lateralOptionGroupsResult
            .normalLateralOptionEntries
            .push({
              optionGraph: someLateralOption,
              optionGraphIndex: lateralOptionIndex,
            });
        }
        return lateralOptionGroupsResult;
      },
      {
        normalLateralOptionEntries: [],
        dataFunctionNameTokenAggragation: makeDataFunctionNameTokenAggragation({
          aggragation_spreadOnTokenMap: spreadOnTokenMap__noOperation,
        }),
      },
    );
  normalLateralOptionEntries
    .forEach(({ optionGraph, optionGraphIndex }) => {
      optionGraph
        .child_leadingToken
        .graph_syntax
        .token_spreadOnTokenMap({
          tokenMapResult,
          associatedOptionGraph: optionGraph,
          associatedOptionIndex: optionGraphIndex,
          selfSyntax: optionGraph
            .child_leadingToken
            .graph_syntax,
        });
    });
  dataFunctionNameTokenAggragation
    .aggragation_spreadOnTokenMap({
      tokenMapResult,
      selfAggragation: dataFunctionNameTokenAggragation,
    });
  return new Uint32Array(tokenMapResult);
}

function makeDataFunctionNameTokenAggragation({
  aggragation_spreadOnTokenMap,
}) {
  return {
    __kind: "DataFunctionNameTokenAggragation",
    aggragation_initialAsciiCodes:
      _asciiCodes__initialAsciiCodes_name_dataFunction_,
    aggragation_bodyAsciiCodes: _asciiCodes__bodyAsciiCodes_name_,
    aggragation_terminalActionCodes: [..._tokenMapColumnTemplate_],
    aggragation_spreadOnTokenMap,
  };
}

const _terminalLateralTokenMap_ = getTerminalLateralTokenMap();

function getTerminalLateralTokenMap() {
  const tokenMapResult = [
    ..._tokenMapColumnTemplate_,
  ];
  _asciiCodes__validSource_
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

export {
  _tokenMapColumnTemplate_,
  getLateralTokenMap__forward,
  getLateralTokenMap__terminal,
};
