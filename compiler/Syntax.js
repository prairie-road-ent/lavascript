import {
  deriveLateralOptions__body,
  deriveLateralOptions__body_inherited,
  deriveLateralOptions__declaration_startBlock,
  deriveLateralOptions__program,
  deriveLateralOptions__set,
  deriveLateralOptions__statement_declaration_data,
  deriveLateralOptions__token,
} from "./deriveLateralOptions.js";
import {
  spreadOnTokenMap__dynamic_name,
  spreadOnTokenMap__dynamic_number,
  spreadOnTokenMap__dynamic_string,
  spreadOnTokenMap__static,
} from "./spreadOnTokenMap.js";
import {
  _asciiCodes__bodyAsciiCodes_name_,
  _asciiCodes__digits_,
  _asciiCodes__uppercaseLetters_,
  _asciiCodes__initialAsciiCodes_name_dataFunction_,
  _asciiCodes__initialAsciiCodes_number_,
  _asciiCodes__stringContent_,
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

function makeSyntax__set({
  syntax_key,
  set_elements,
}) {
  return {
    __kind: "Syntax_Set",
    syntax_deriveLateralOptions: deriveLateralOptions__set,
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
  selfSyntax,
  terminalAsciiCodesResult,
}) {
  terminalAsciiCodesResult
    .push(
      selfSyntax
        .static_ascii
        .charAt(0),
    );
}

function makeSyntax__token_dynamic_name({
  syntax_key,
  name_initialAsciiCodes,
  name_bodyAsciiCodes,
}) {
  return {
    __kind: "Syntax_Token_Dynamic_Name",
    syntax_deriveLateralOptions: deriveLateralOptions__token,
    token_spreadOnTokenMap: spreadOnTokenMap__dynamic_name,
    token_pushInitialAsciiCodes: pushInitialAsciiCodes__dynamic_name,
    syntax_key,
    name_initialAsciiCodes,
    name_bodyAsciiCodes,
  };
}

function pushInitialAsciiCodes__dynamic_name({
  selfSyntax,
  terminalAsciiCodesResult,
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
    syntax_key: "literal_number",
    syntax_deriveLateralOptions: deriveLateralOptions__token,
    token_spreadOnTokenMap: spreadOnTokenMap__dynamic_number,
    token_pushInitialAsciiCodes: pushInitialAsciiCodes__dynamic_number,
    number_initialAsciiCodes: _asciiCodes__initialAsciiCodes_number_,
    number_bodyAsciiCodes: _asciiCodes__digits_,
    number_decimalDelimiter: _AsciiMap__glyphCodes_
      .__period__,
  };
}

function pushInitialAsciiCodes__dynamic_number(
  selfSyntax,
  terminalAsciiCodesResult,
) {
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
  selfSyntax,
  terminalAsciiCodesResult,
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
  __name_dataFunction__: makeSyntax__token_dynamic_name({
    syntax_key: "name_dataFunction",
    name_initialAsciiCodes: _asciiCodes__initialAsciiCodes_name_dataFunction_,
    name_bodyAsciiCodes: _asciiCodes__bodyAsciiCodes_name_,
  }),
  __name_model__: makeSyntax__token_dynamic_name({
    syntax_key: "name_model",
    name_initialAsciiCodes: _asciiCodes__uppercaseLetters_,
    name_bodyAsciiCodes: _asciiCodes__bodyAsciiCodes_name_,
  }),
  __literal_number__: makeSyntax__token_dynamic_number(),
  __literal_string_singleQuote__: makeSyntax__token_dynamic_string({
    syntax_key: "literal_string_singleQuote",
    string_delimiterAsciiCode: _AsciiMap__glyphCodes_
      .__singleQuote__,
  }),
  __literal_string_doubleQuote__: makeSyntax__token_dynamic_string({
    syntax_key: "literal_string_doubleQuote",
    string_delimiterAsciiCode: _AsciiMap__glyphCodes_
      .__doubleQuote__,
  }),
};

const _programSyntax__lavascript_ = makeSyntax__program({
  syntax_key: "program_lavascript",
  program_declarations: makeSyntax__set({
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
      body_statements: makeSyntax__set({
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
  if (newSyntaxNode.__blockBody) {
    startBlockSyntaxNodeResult
      .block_body = newSyntaxNode;
  } else {
    throw "invalid path: handleNewSyntaxNode__startBlock";
  }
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
  baseSyntaxNodeResult,
  currentSyntaxNodeResult,
) {
  // TODO
}

function makeSyntax__statement_declaration_data() {
  return {
    __kind: "Syntax_Base_Layer_Statement_Declaration_Data",
    syntax_key: "statement_declaration_data",
    syntax_deriveLateralOptions:
      deriveLateralOptions__statement_declaration_data,
    base_initializeSyntaxNodeResult: initializeSyntaxNodeResult__statement_declaration_data,
    base_handleNewToken: handleNewToken__statement_declaration_data,
    base_handleNewSyntaxNode: handleNewSyntaxNode__statement_declaration_data,
    declaration_keyword: _SyntaxMap__keywords_
      .__data__,
    data_name: _SyntaxMap__dynamicTokens_
      .__name_dataFunction__,
    data_assignmentDelimiter: _SyntaxMap__delimiters_.__equals__,
    data_expressions: makeSyntax__set({
      syntax_key: "dataDeclaration_expressions",
      set_elements: [
        // TODO
      ],
    }),
  };
}

function initializeSyntaxNodeResult__statement_declaration_data() {
	return {
		__kind: 'SyntaxNode_Statement_Declaration_Data',
		node_key: null, // TODO
		data_name: _null__uninitialized_,
		data_value: _null__uninitialized_
	}
}

function handleNewToken__statement_declaration_data() {
	// TODO
}

function handleNewSyntaxNode__statement_declaration_data() {
	// TODO
}

export { _programSyntax__lavascript_ };
