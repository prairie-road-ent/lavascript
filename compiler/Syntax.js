import {
  deriveLateralOptions__body,
  deriveLateralOptions__body_inherited,
  deriveLateralOptions__declaration_startBlock,
  deriveLateralOptions__program,
  deriveLateralOptions__set,
  deriveLateralOptions__token,
} from "./deriveLateralOptions.js";
import { spreadOnTokenMap__static } from "./spreadOnTokenMap.js";
import { _AsciiMap__glyphStrings_ } from "./Ascii.js";
import { _null__irrelevant_, _null__uninitialized_ } from "./general.js"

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
		__kind: 'SyntaxNode_Program',
		program_declarations: {}
	}
}

function handleNewSyntaxNode__program(
	programSyntaxNodeResult,
	newSyntaxNode
) {
	if (newSyntaxNode.__declaration) {
		programSyntaxNodeResult
			.program_declarations[newSyntaxNode.node_key] = newSyntaxNode
	}
	else {
		throw 'invalid path: handleNewSyntaxNode__program'
	}
}

function makeSyntax__set_declarations({
  syntax_key,
  set_elements,
}) {
  return {
    __kind: "Syntax_Set_Declarations",
    syntax_deriveLateralOptions: deriveLateralOptions__set,
    syntax_key,
    set_elements,
  };
}

// function body, model body, static dependency group, runtime dependency group, generic dependency group
function makeSyntax__set_statements({
  syntax_key,
  set_elements,
}) {
  return {
    __kind: "Syntax_Set_Statements",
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

function makeSyntax__token_static_keyword({
  syntax_key,
  static_asciiString,
}) {
  return {
    __kind: "Syntax_Token_Static_Keyword",
    syntax_deriveLateralOptions: deriveLateralOptions__token,
    token_spreadOnTokenMap: spreadOnTokenMap__static,
    token_pushInitialAsciiCodes: pushInitialAsciiCodes__static,
    syntax_key,
    static_asciiString,
  };
}

function makeSyntax__token_static_delimiter({
  syntax_key,
  static_asciiString,
}) {
  return {
    __kind: "Syntax_Token_Static_Delimiter",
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

const _SyntaxMap__delimiters_ = {
  __leftCurlyBrace__: makeSyntax__token_static_delimiter({
    syntax_key: "delimiter_leftCurlyBrace",
    static_asciiString: _AsciiMap__glyphStrings_
      .__leftCurlyBrace__,
  }),
  __rightCurlyBrace__: makeSyntax__token_static_delimiter({
    syntax_key: "delimiter_rightCurlyBrace",
    static_asciiString: _AsciiMap__glyphStrings_
      .__rightCurlyBrace__,
  }),
};

const _SyntaxMap__keywords_ = {
  __start__: makeSyntax__token_static_keyword({
    syntax_key: "keyword_start",
    static_asciiString: "start",
  }),
};

const _programSyntax__lavascript_ = makeSyntax__program({
  syntax_key: "program_lavascript",
  program_declarations: makeSyntax__set_declarations({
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
      base_initializeSyntaxNodeResult: initializeSyntaxNodeResult__startBlock_body,
      base_handleNewToken: handleNewToken__startBlock_body,
      base_handleNewSyntaxNode: handleNewSyntaxNode__startBlock_body,
      body_startDelimiter: _SyntaxMap__delimiters_
        .__leftCurlyBrace__,
      body_endDelimiter: _SyntaxMap__delimiters_
        .__rightCurlyBrace__,
      body_statements: makeSyntax__set_statements({
        syntax_key: "startBlock_statements",
        set_elements: [],
      }),
    }),
  };
}

function initializeSyntaxNodeResult__startBlock() {
	return {
		__kind: 'SyntaxNode_Declaration_StartBlock',
		__declaration: true,
		node_key: 'declaration_startBlock',
		block_body: _null__uninitialized_
	}
}

function handleNewSyntaxNode__startBlock(
	startBlockSyntaxNodeResult,
	newSyntaxNode
) {
	if (newSyntaxNode.__blockBody) {
		startBlockSyntaxNodeResult
			.block_body = newSyntaxNode
	}
	else {
		throw 'invalid path: handleNewSyntaxNode__startBlock'
	}
}

function initializeSyntaxNodeResult__startBlock_body() {
	return {
		__kind: 'SyntaxNode_StartBlockBody',
		__blockBody: true,
		node_key: 'startBlock_body',
		body_statements: []
	}
}

function handleNewToken__startBlock_body() {
	// no operation
}

function handleNewSyntaxNode__startBlock_body(
	baseSyntaxNodeResult,
	currentSyntaxNodeResult
) {
	// TODO
}

export { _programSyntax__lavascript_ };
