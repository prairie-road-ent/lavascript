import {
  updateLateralOptions__program,
  updateLateralOptions__set_declarations,
  updateLateralOptions__declaration_startBlock
} from "./updateLateralOptions.js";

function makeSyntax__program({
  syntax_key,
  program_declarations,
}) {
  return {
    __kind: "Syntax_Program",
    syntax_updateLateralOptions: updateLateralOptions__program,
    syntax_key,
    program_declarations,
  };
}

function makeSyntax__set_declarations({
  syntax_key,
  set_elements,
}) {
  return {
    __kind: "Syntax_Set_Declarations",
    syntax_updateLateralOptions: updateLateralOptions__set_declarations,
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
    syntax_updateLateralOptions: todo,
    syntax_key,
    set_elements,
  };
}

function makeSyntax__token_static_keyword({
  syntax_key,
  static_asciiString,
}) {
  return {
    __kind: "Syntax_Token_Static_Keyword",
    syntax_updateLateralOptions: todo,
    syntax_key,
    static_asciiString,
  };
}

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
    __kind: "Syntax_Declaration_StartBlock",
    syntax_key: "declaration_startBlock",
    syntax_updateLateralOptions: updateLateralOptions__declaration_startBlock,
    declaration_keyword: _SyntaxMap__keywords_.__start__,
    startBlock_body: makeSyntax__statementBody_base({
      syntax_key: "startBlock_body",
      body_statements: makeSyntax__set_statements({
        syntax_key: "startBlock_statements",
        set_elements: [],
      }),
    }),
  };
}

export {
  _programSyntax__lavascript_,
};
