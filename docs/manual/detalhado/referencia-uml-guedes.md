# UML reference and modeling criteria

Main reference: GUEDES, Gilleanes T. A. **UML 2: uma abordagem prática**. 3rd ed. São Paulo: Novatec, 2018. ISBN 978-85-7522-644-5. Consulted in the PDF provided by the group. The page numbers below are the position in the 657-page PDF; they can differ from the printed pagination.

The book guides the notation and the organization of the documentation. Stacklyst's rules are checked in the project's code; the banking examples and other systems in the book are not requirements of this platform. The texts and diagrams of this revision are the project's own.

## Use cases and their specification

According to section 3.4 (PDF, pp. 65-67), a use case must explain the actor's goal and the system's response in understandable language. The catalog identifies name and ID, main actor, preconditions, main flow, expected result and alternatives. Code references and business rules complement the specification and allow the implementation to be checked. UML accepts different formats for this documentation; the adopted structure is an adaptation to the project.

Each step of the catalog must be read as an interaction between actor and system. In the diagram, the ellipses represent goals or reused behaviors. Tables, React components, routes and queries are detailed in the structural models and in the sequences, without turning them into human actors.

## Actor inheritance

Generalization/specialization follows section 3.7 (PDF, pp. 70-73). Evaluator, Recruiter and Administrator specialize User. The solid line ends in a hollow triangle pointing to User, the general actor. A specialized role takes part in User's common interactions and adds the interactions authorized for its role.

This generalization represents interaction roles. It does not claim that there are TypeScript subclasses with these names, nor does it grant permissions at runtime: the server still validates session, role, ownership and scope. The same person can hold more than one role. Sign-up, recovery and public verification are User interactions whose preconditions allow the absence of a session.

## Include, extend and extension points

In an include, the called behavior is mandatory in the context of the case that includes it (section 3.8; PDF, pp. 74-75). The dashed dependency with «include» points from the base case to the included one. In the overview, Solve exercises includes Grade an answer; Submit a duel solution includes Run code. Input validation and authorization come before the actual run, according to the documented alternative flows.

In an extend, the additional behavior happens under a condition, at an identifiable point of the base case (sections 3.9 to 3.11; PDF, pp. 76-80). The dashed dependency with «extend» points from the extension to the base case. Run code extends Grade an answer when the activity is a code one, at the point grade code. Consult help extends Solve exercises if the user asks for it and the mode allows it, at the point consult help. Objective activities can be graded without running code; help is not a mandatory step of every exercise.

Include and extend relations describe behavioral dependency. They do not indicate a chronological order of navigation. Authentication is a precondition of the protected flows; an “include Log in” is not repeated for every operation.

## Classes and persistence

Chapters 2 and 4 provide the basis for classes, attributes, operations and multiplicities. Section 4.15 (PDF, pp. 213-218) distinguishes classes from tables and discusses mapping to persistence. The CL views of this revision are conceptual, with names in Portuguese and domain responsibilities. The overview has eight classes; the specific views have four to six. A conceptual class does not claim that there is a TypeScript class declaration with the same name.

The DER views are relational slices in UML class notation: ten tables in the overview and four or five in the specific views. CP means primary key and CE, foreign key. The visible names are translations; the correspondence table identifies the real tables and fields. Auxiliary fields and relations remain in the full database dictionary. The installed Astah UML does not offer the ER editor of the Professional edition; the notation used is explicit. The reduction is one of presentation, without changing the schema.

## Sequences and the link with the code

Chapter 7 guides participants, lifelines, messages, returns and conditions. Sections 7.3.3 and 7.8 (PDF, pp. 272-273 and 286-293) support reading responses and alternatives. The vertical order shows the progress of the interaction; the horizontal position separates responsibilities.

In the native views of this revision, calls are editable UML messages and conditions are guards on the messages and response notes. Responses can be expressed in the return values of the calls and in result notes, without redundant return arrows. The full sequences must be read together with the textual flow and its alternatives. The slices SQ01-A to SQ01-C and SQ11-A to SQ11-F relate part of the interaction to the real file and lines of the implementation.

The main scenario, the alternative paths and the planned failures have to agree with the specification. An error return does not prove success, a preview does not grant a submission reward and a repetition must not be documented as new XP credit. These are implementation rules checked separately from the bibliographic reference.

## Use in the seminar

The order of the presentation follows the teacher's guidance: prototype, FR/NFR/BR, structural models, full sequence, slices with code and practical demonstration. The Guedes reference is the basis for the models; the order, the time and the division among members come from the seminar guidance. The previously approved activity diagrams remain preserved.
