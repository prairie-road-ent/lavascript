import {
  deriveLateralOptions__body,
  deriveLateralOptions__body_inherited,
  deriveLateralOptions__declaration_startBlock,
  deriveLateralOptions__literal,
  deriveLateralOptions__program,
  deriveLateralOptions__set_cyclic,
  deriveLateralOptions__set_expressions,
  deriveLateralOptions__statement_declaration_data,
  deriveLateralOptions__token,
} from "./deriveLateralOptions.js";
import {
  spreadOnTokenMap__dynamic_name_model,
  spreadOnTokenMap__dynamic_number,
  spreadOnTokenMap__dynamic_string,
  spreadOnTokenMap__static,
} from "./spreadOnTokenMap.js";
import {
  _asciiCodes__bodyAsciiCodes_name_,
  _asciiCodes__digits_,
  _asciiCodes__initialAsciiCodes_name_dataFunction_,
  _asciiCodes__initialAsciiCodes_number_,
  _asciiCodes__stringContent_,
  _asciiCodes__uppercaseLetters_,
  _AsciiMap__glyphCodes_,
  _AsciiMap__glyphStrings_,
} from "./Ascii.js";
import { _null__irrelevant_, _null__uninitialized_ } from "./general.js";

function makeSyntax__program({
  syntax_key,
  program_declarations,
}) {
  return {
    __kind: "Syntax_Base_Program",
    syntax_deriveLateralOptions: deriveLateralOptions__program,
    base_initializeSyntaxNodeResult: initializeSyntaxNodeResult__program,
    base_handleNewToken: _null__irrelevant_,
    base_handleNewSyntaxNode: handleNewSyntaxNode__program,
    syntax_key,
    program_declarations,
  };
}

function initializeSyntaxNodeResult__program() {
  return {
    __kind: "SyntaxNode_Program",
    program_declarations: {},
  };
}

function handleNewSyntaxNode__program(
  programSyntaxNodeResult,
  newSyntaxNode,
) {
  if (newSyntaxNode.__declaration) {
    programSyntaxNodeResult
      .program_declarations[newSyntaxNode.declaration_key] = newSyntaxNode;
  } else {
    throw "invalid path: handleNewSyntaxNode__program";
  }
}

function makeSyntax__set_cyclic({
  syntax_key,
  set_elements,
}) {
  return {
    __kind: "Syntax_Set_Cyclic",
    syntax_deriveLateralOptions: deriveLateralOptions__set_cyclic,
    syntax_key,
    set_elements,
  };
}

function makeSyntax__set_expressions({
  syntax_key,
  set_elements,
}) {
  return {
    __kind: "Syntax_Set_Expressions",
    syntax_deriveLateralOptions: deriveLateralOptions__set_expressions,
    syntax_key,
    set_elements,
  };
}

function makeSyntax__body({
  syntax_key,
  base_initializeSyntaxNodeResult,
  base_handleNewToken,
  base_handleNewSyntaxNode,
  body_startDelimiter,
  body_endDelimiter,
  body_statements,
}) {
  return {
    __kind: "Syntax_Base_Layer_Body",
    syntax_deriveLateralOptions: deriveLateralOptions__body,
    syntax_key,
    base_initializeSyntaxNodeResult,
    base_handleNewToken,
    base_handleNewSyntaxNode,
    body_startDelimiter,
    body_endDelimiter,
    body_statements,
  };
}

function makeSyntax__body_inherited({
  syntax_key,
}) {
  return {
    __kind: "Syntax_Body_Inherited",
    syntax_deriveLateralOptions: deriveLateralOptions__body_inherited,
    syntax_key,
  };
}

function makeSyntax__literal({
  syntax_key,
  literal_token,
}) {
  return {
    __kind: "Syntax_Base_Layer_Literal",
    syntax_deriveLateralOptions: deriveLateralOptions__literal,
    base_initializeSyntaxNodeResult: initializeSyntaxNodeResult__literal,
    base_handleNewToken: handleNewToken__literal,
    base_handleNewSyntaxNode: handleNewSyntaxNode__literal,
    syntax_key,
    literal_token,
  };
}

function initializeSyntaxNodeResult__literal(parseState) {
  return {
    __kind: "SyntaxNode_Literal",
    literal_value: String.fromCharCode(
      ...parseState.tokenAsciiCodes,
    ),
  };
}

function handleNewToken__literal() {}

function handleNewSyntaxNode__literal() {}

function makeSyntax__token_static({
  syntax_key,
  static_asciiString,
}) {
  return {
    __kind: "Syntax_Token_Static",
    syntax_deriveLateralOptions: deriveLateralOptions__token,
    token_spreadOnTokenMap: spreadOnTokenMap__static,
    token_pushInitialAsciiCodes: pushInitialAsciiCodes__static,
    syntax_key,
    static_asciiString,
  };
}

function pushInitialAsciiCodes__static({
  terminalAsciiCodesResult,
  selfSyntax,
}) {
  terminalAsciiCodesResult
    .push(
      selfSyntax
        .static_asciiString
        .charCodeAt(0),
    );
}

function makeSyntax__token_dynamic_name_dataFunction() {
  return {
    __kind: "Syntax_Token_Dynamic_Name_DataFunction",
    syntax_key: "name_dataFunction",
    syntax_deriveLateralOptions: deriveLateralOptions__token,
    token_pushInitialAsciiCodes: pushInitialAsciiCodes__dynamic_name,
    name_initialAsciiCodes: _asciiCodes__initialAsciiCodes_name_dataFunction_,
    token_spreadOnTokenMap: _null__irrelevant_,
  };
}

function makeSyntax__token_dynamic_name_model() {
  return {
    __kind: "Syntax_Token_Dynamic_Name_Model",
    syntax_key: "name_model",
    syntax_deriveLateralOptions: deriveLateralOptions__token,
    token_pushInitialAsciiCodes: pushInitialAsciiCodes__dynamic_name,
    token_spreadOnTokenMap: spreadOnTokenMap__dynamic_name_model,
    name_initialAsciiCodes: _asciiCodes__uppercaseLetters_,
    model_bodyAsciiCodes: _asciiCodes__bodyAsciiCodes_name_,
  };
}

function pushInitialAsciiCodes__dynamic_name({
  terminalAsciiCodesResult,
  selfSyntax,
}) {
  terminalAsciiCodesResult
    .push(
      ...selfSyntax
        .name_initialAsciiCodes,
    );
}

function makeSyntax__token_dynamic_number() {
  return {
    __kind: "Syntax_Token_Dynamic_Number",
    syntax_key: "number",
    syntax_deriveLateralOptions: deriveLateralOptions__token,
    token_spreadOnTokenMap: spreadOnTokenMap__dynamic_number,
    token_pushInitialAsciiCodes: pushInitialAsciiCodes__dynamic_number,
    number_initialAsciiCodes: _asciiCodes__initialAsciiCodes_number_,
    number_bodyAsciiCodes: _asciiCodes__digits_,
    number_decimalDelimiter: _AsciiMap__glyphCodes_
      .__period__,
  };
}

function pushInitialAsciiCodes__dynamic_number({
  terminalAsciiCodesResult,
  selfSyntax,
}) {
  terminalAsciiCodesResult
    .push(
      ...selfSyntax
        .number_initialAsciiCodes,
    );
}

function makeSyntax__token_dynamic_string({
  syntax_key,
  string_delimiterAsciiCode,
}) {
  return {
    __kind: "Syntax_Token_Dynamic_String",
    syntax_deriveLateralOptions: deriveLateralOptions__token,
    token_spreadOnTokenMap: spreadOnTokenMap__dynamic_string,
    token_pushInitialAsciiCodes: pushInitialAsciiCodes__dynamic_string,
    string_contentAsciiCodes: _asciiCodes__stringContent_,
    syntax_key,
    string_delimiterAsciiCode,
  };
}

function pushInitialAsciiCodes__dynamic_string({
  terminalAsciiCodesResult,
  selfSyntax,
}) {
  terminalAsciiCodesResult
    .push(
      selfSyntax
        .string_delimiterAsciiCode,
    );
}

const _SyntaxMap__delimiters_ = {
  __leftCurlyBrace__: makeSyntax__token_static({
    syntax_key: "delimiter_leftCurlyBrace",
    static_asciiString: _AsciiMap__glyphStrings_
      .__leftCurlyBrace__,
  }),
  __rightCurlyBrace__: makeSyntax__token_static({
    syntax_key: "delimiter_rightCurlyBrace",
    static_asciiString: _AsciiMap__glyphStrings_
      .__rightCurlyBrace__,
  }),
  __equals__: makeSyntax__token_static({
    syntax_key: "delimiter_equals",
    static_asciiString: _AsciiMap__glyphStrings_
      .__equals__,
  }),
};

const _SyntaxMap__keywords_ = {
  __start__: makeSyntax__token_static({
    syntax_key: "keyword_start",
    static_asciiString: "start",
  }),
  __data__: makeSyntax__token_static({
    syntax_key: "keyword_data",
    static_asciiString: "data",
  }),
};

const _SyntaxMap__dynamicTokens_ = {
  __name_dataFunction__: makeSyntax__token_dynamic_name_dataFunction(),
  __name_model__: makeSyntax__token_dynamic_name_model(),
  __number__: makeSyntax__token_dynamic_number(),
  __string_singleQuote__: makeSyntax__token_dynamic_string({
    syntax_key: "string_singleQuote",
    string_delimiterAsciiCode: _AsciiMap__glyphCodes_
      .__singleQuote__,
  }),
  __string_doubleQuote__: makeSyntax__token_dynamic_string({
    syntax_key: "string_doubleQuote",
    string_delimiterAsciiCode: _AsciiMap__glyphCodes_
      .__doubleQuote__,
  }),
};

const _SyntaxMap__literals_ = {
  __string_doubleQuote__: makeSyntax__literal({
    syntax_key: "literal_string_doubleQuote",
    literal_token: _SyntaxMap__dynamicTokens_
      .__string_doubleQuote__,
  }),
  __string_singleQuote__: makeSyntax__literal({
    syntax_key: "literal_string_singleQuote",
    literal_token: _SyntaxMap__dynamicTokens_
      .__string_singleQuote__,
  }),
};

const _programSyntax__lavascript_ = makeSyntax__program({
  syntax_key: "program_lavascript",
  program_declarations: makeSyntax__set_cyclic({
    syntax_key: "declarations_program",
    set_elements: [
      makeSyntax__declaration_startBlock(),
    ],
  }),
});

function makeSyntax__declaration_startBlock() {
  return {
    __kind: "Syntax_Base_Layer_Declaration_StartBlock",
    syntax_key: "declaration_startBlock",
    syntax_deriveLateralOptions: deriveLateralOptions__declaration_startBlock,
    base_initializeSyntaxNodeResult: initializeSyntaxNodeResult__startBlock,
    base_handleNewToken: _null__irrelevant_,
    base_handleNewSyntaxNode: handleNewSyntaxNode__startBlock,
    declaration_keyword: _SyntaxMap__keywords_
      .__start__,
    startBlock_body: makeSyntax__body({
      syntax_key: "startBlock_body",
      base_initializeSyntaxNodeResult:
        initializeSyntaxNodeResult__startBlock_body,
      base_handleNewToken: handleNewToken__startBlock_body,
      base_handleNewSyntaxNode: handleNewSyntaxNode__startBlock_body,
      body_startDelimiter: _SyntaxMap__delimiters_
        .__leftCurlyBrace__,
      body_endDelimiter: _SyntaxMap__delimiters_
        .__rightCurlyBrace__,
      body_statements: makeSyntax__set_cyclic({
        syntax_key: "startBlock_statements",
        set_elements: [
          makeSyntax__statement_declaration_data(),
        ],
      }),
    }),
  };
}

function initializeSyntaxNodeResult__startBlock() {
  return {
    __kind: "SyntaxNode_Declaration_StartBlock",
    __declaration: true,
    declaration_key: "declaration_startBlock",
    block_body: _null__uninitialized_,
  };
}

function handleNewSyntaxNode__startBlock(
  startBlockSyntaxNodeResult,
  newSyntaxNode,
) {
  startBlockSyntaxNodeResult
    .block_body = newSyntaxNode;
}

function initializeSyntaxNodeResult__startBlock_body() {
  return {
    __kind: "SyntaxNode_StartBlockBody",
    __blockBody: true,
    body_statements: [],
  };
}

function handleNewToken__startBlock_body() {
  // no operation
}

function handleNewSyntaxNode__startBlock_body(
  bodySyntaxNodeResult,
  newStatementSyntaxNode,
) {
  bodySyntaxNodeResult
    .body_statements
    .push(newStatementSyntaxNode);
}

function makeSyntax__statement_declaration_data() {
  return {
    __kind: "Syntax_Base_Layer_Statement_Declaration_Data",
    syntax_key: "statement_declaration_data",
    syntax_deriveLateralOptions:
      deriveLateralOptions__statement_declaration_data,
    base_initializeSyntaxNodeResult:
      initializeSyntaxNodeResult__statement_declaration_data,
    base_handleNewToken: handleNewToken__statement_declaration_data,
    base_handleNewSyntaxNode: handleNewSyntaxNode__statement_declaration_data,
    declaration_keyword: _SyntaxMap__keywords_
      .__data__,
    data_name: _SyntaxMap__dynamicTokens_
      .__name_dataFunction__,
    data_assignmentDelimiter: _SyntaxMap__delimiters_
      .__equals__,
    data_expressions: makeSyntax__set_expressions({
      syntax_key: "dataDeclaration_expressions",
      set_elements: [
        _SyntaxMap__literals_
          .__string_doubleQuote__,
        _SyntaxMap__literals_
          .__string_singleQuote__,
      ],
    }),
  };
}

function initializeSyntaxNodeResult__statement_declaration_data() {
  return {
    __kind: "SyntaxNode_Statement_Declaration_Data",
    data_name: _null__uninitialized_,
    data_value: _null__uninitialized_,
  };
}

function handleNewToken__statement_declaration_data(
  parseState,
) {
  const newTokenSyntaxKey = parseState.currentGraph.graph_syntax.syntax_key;
  if (newTokenSyntaxKey === "name_dataFunction") {
    parseState
      .currentSyntaxNodeResult
      .data_name = String.fromCharCode(
        ...parseState.tokenAsciiCodes,
      );
  } else if (newTokenSyntaxKey === "delimiter_equals") {
    // no operation
  }
}

function handleNewSyntaxNode__statement_declaration_data(
  syntaxNodeResult__statement_declaration_data,
  newSyntaxNode__expression,
) {
  syntaxNodeResult__statement_declaration_data
    .data_value = newSyntaxNode__expression;
}

export { _programSyntax__lavascript_, _SyntaxMap__dynamicTokens_ };
