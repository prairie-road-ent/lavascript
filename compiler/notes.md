syntax alone does not constitute a language. a language does not meaningfully
exist without a compiler and supporting tooling. without exception, the primary
compiler of every major language is a convoluted rat's nest which display a
dizzing array of incoherence and distortion. the amount of indirection threaded
throughout these codebases makes understanding how they operate a near
impossible task. this barrier to understanding almost makes the fact that they
are open-source irrelevant. sure they are amazing feats of engineering (llvm,
gcc, dare i say v8), and truly do empower millions of developers around the
world to implement solutions to their own problems, yet their accessibility
makes it such that their users are held hostage to a degree due to their
complexity and the politics that surrounds them. given the state of things,
lavascript is as much about the toolchain (compiler, editor, .etc) and its
implementation as it is the syntax.

ideally, a professional developer who uses lavascript, would be able to have a
solid understanding of how the compiler is architected and implemented within 10
focused hours of studying, regardless of previous experience with compiler and
language design. improving the accessibility of the compiler is a priority for
lavascript, however, compilers are complicated, especially when it comes to
parsing.

how can accessiblity be improved relative to modern compilers?

- forego complicated and redundant syntax sugar (infix arithmetic operations
  with precedence)

- centralize syntax definitions/descriptions using interfaces/objects with
  descriptive property names (no gatekeeping grammars (context-free,
  backus-naur, .etc))

- tailored orthogonal implementation highlighting handled use-cases with
  descriptive systemized names while minimizing cyclomatic complexity
  (conditionals, code-path branching, .etc)

time for disclosure, i'm not a compiler engineer nor a language expert. i've
never implemented a compiler. in fact, i'm fairly ignorant to the details and
nuances of modern compilers. in a lot of ways this is a feature, my miseducation
is minimal relative to the experts in the field, though i do have blind spots.
also im cheating, lavascript targets javascript.

for lavascript, the parser is the main challenge, specifically the process of
iterating over a source file's bytes and generating a representative data
structure that can be traversed, analyzed, transformed, and re-rendered.
interpreting intent and disambiguating overlapping overloaded syntax features
from a sequence of characters is non-trivial to say the least. at the point of
writing this, my mind has been swimming around the complextities and edge-cases
of parsing a language for the past couple of months and possibly more (honestly
i've lost count). everytime i think i have a workable implementation that
doesn't compromise on clarity, i run into a new edge-case forcing me to step
back and rethink my approach or forego some syntax feature that i've grown
accustomed to and thought i wanted (almost all of the time for the better when
thought through).

parser architecture overview:

the parser sequentially iterates over each byte in a source file feeding it into
an encoded table that maps ascii codes to encoded parser instructions which
direct the parser on the next steps to take. as instructions are decoded and
executed, a graph, representating the syntax features, is traversed where the
current node represents the parsers current context and which syntax features
are possibly next. while the graph is traversed a stack is maintained keeping
track of the broader context in terms of recursive syntax layers (function
declaration -> function body -> variable declarations, .etc). as layers are
processed, representative data structures of those layers are generated and
placed within their containing layers structure which then eventually go into
the file's correlating structure. then as each file is parsed the file's
structure is placed into the program's structure.

parser challenges:

- no look ahead or look behind (each byte is processed in order and only once)

i don't have much commentary or details on why i don't want look behind or look
ahead, except that it adds complexity. if we can have a workable solution
without either then why would i want to needlessly make things more difficult
than they already are.

- recursive syntax features/definitions

an example of a recursive syntax feature would be nested if/else or nested while
loops. also recursive syntax features don't necessarily need to be self-similiar
meaning that the statements that are valid in a while loop are also valid within
an if body that is within that while loop. this recursive characteristic of our
desired syntax first needs to be described as well as handled when
compiling/transforming the syntax definitions/descriptions into the parser
graph. the consequences of this feature are not readily apparent, though it does
exert a great pressure on the implementation coming just short of contorting it
all together. specifically it makes it difficult to have a one size fits all
solution when handling the compilation/transformation of layer syntax features
into graph nodes. the difficulty being that the layer graph nodes which need to
be recursive have to remain ignorant of their context to a degree such that
their next graph options can not be encoded within themselves because that would
break their encapsulation and general reusablilty which is what enables
recursive syntax features. the result of this is that we have to make use of a
stack to manage layer context, which isnt the biggest deal as its rather
standard within parsers. using a stack isnt without its own pressures, for
instance it demands that the recursive layer is the last node within its
containing layer and that the traversal from itself to its neighbor is linear or
put more understandably the next syntax layer cannot be itself. enabling
recursive syntax also exerts pressures onto how the syntax can be
defined/described and requires that the recursive syntax feature is well scoped
and the recursive syntax root's definition can be propagated/inherited. in
lavascripts case, this takes the form in two syntax model kinds, the first being
blockBody_base and the other being blockBody_inherited. blockBody_base
encapsulates the startDelimiter, the endDelimiter, and an array of valid
statement syntax elements. within those statement syntax descriptions, a
blockBody_inherited element can be used signalling and defining that the valid
statements are the same as its nearest containing blockBody_base element. if the
set of valid statement elements changes even in the slightest then a new
blockBody_base element needs to be defined meaning their can be multiple
statement set boundaries nested within each other. when the layergraph nodes are
being compiled and an blockBody_inherited node is encountered it is then
replaced with the nearest containing blockBody_base node thus terminating the
recursion. as mentioned earlier, the blockBody_base graph node cannot break
encapusulation meaning that when the parser has completed parsing said node that
the next possible valid graph nodes aren't known meaning the only valid action
that can be taken is finish the layer and popping off the containing layer node
from the stack and which itself contains the possible next graph nodes. that is
why all recursive layers (blockBodies) must be the tail element within its
containing layer because its containing layer is the node that is context aware
and understands its next options where the recursive block must remain ingnorant
in order to facilitate being drop-in replaceable by the source blockBody. this
is one reason why i haven't yet figured out how to encode directly (and may
never) the next valid options directly into a layer's tail element, which if
possible would enable a simpler graph traversal mechanism where a stack wouldn't
be needed and only a single action (nextLayerGraph) for traversing layer graphs
would be needed rather than two needed with the stack based approach which mark
the beginning (startLayerGraph) and end (endLayerGraph) of a layer's parsing.
the other reason why i haven't figured out how to simplify the parser traversal
mechanism to the simpler approach is because of the following challenge,
managing/scoping/generating layer results.

technically speaking, nested conditional blocks and while loops aren't strictly
necessary. they are rarely needed and can be workaround with a function
invocation when they are. recursive expressions and in the case of lavascript
nested model declarations are very much necessary.

- managing/scoping/generating layer results

the whole point of the parser is to transform a raw text file of source code
into malleable queryable data structure which can be used to generate code and
be leveraged by supporting tooling. generating said data structure requires
state to be managed in a scoped/encapsulated way in order to have layer result
reducers be coherent and simple. a layer result reducer is a function that takes
in a newly completed/minted immediate child layer result and inserts it into its
respective location in the containing layer's result. this is why the hybrid
approach of graph/stack traversal has been settled on because the stack
mechanism enables both recursive syntax features and scoped/encapsulated layer
result reducers. their is a pure graph approach that enables scoped/encapsulated
layer reducers but it prevents a simple solution for recursive syntax features.
that solution replaces the stack with the tail base layer node's having the
possible next graph options encoded directly into the node rather than using the
opaque finsihLayer action but that breaks tail layer encapsulation and thus
recursion. the stack based approach is nice in this context because it does a
good job of enabling focused scoped reducers which keeps ambigous child layer
results to a minimum and thus keeps the number of unique cases to a minimum.
