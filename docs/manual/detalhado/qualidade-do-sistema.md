# System quality and classification of the non-functional requirements

This section applies the two visual references provided by the group: the classification of non-functional requirements into product, organization and external factors; and the division of McCall's factors into product operation, revision and transition. They complement the UML reference by Gilleanes Guedes. The images guide the analysis; they are not evidence that the platform has already met all the criteria.

## How to read quality requirements

An FR states the capability offered. A BR defines a decision policy of the domain. An NFR characterizes quality, a technical constraint or an operating condition. The matrix keeps F, R and Q as IDs of these three categories. For example, submitting an answer is an FR; crediting only the first eligible completion is a BR; preserving that limit under concurrent requests is an integrity/reliability NFR.

The example matrix sent by the group uses terms from a cinema system. Its contents were not transferred as Stacklyst requirements. Classifying any “control” or “count” action automatically as an NFR is also avoided: the classification depends on what the requirement specifies.

## Product requirements

| Category of the reference | Related NFRs  | Application to Stacklyst                                                                          | Acceptance evidence                                                                                                  |
| ------------------------- | ------------- | ------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Usability                 | Q04, Q12      | Keyboard navigation, focus, responsive screens, waiting feedback, confirmation and error          | Go through a journey by keyboard and check the result at the supported sizes                                         |
| Efficiency: performance   | Q07           | Paginated feed and history, access filters before selection, query limits                         | Inspect the query and the cursor; measure with a defined data volume and environment before promising a maximum time |
| Efficiency: space         | Q07, Q09      | Avoid loading the full history and keep the necessary snapshots and IDs                           | Check response size, media limits and the approved retention policy                                                  |
| Dependability             | Q02, Q05, Q09 | Repetitions, concurrency and external failures preserve state and rewards                         | Repeat a submission, simulate unavailability and run a concurrent test with a real database                          |
| Information security      | Q01, Q03, Q06 | Session and authorization by resource; answer keys and private data do not appear in a public DTO | Check responses for owner, third party, recruiter, evaluator and administrator                                       |

## Organizational requirements

| Category of the reference | Related NFRs  | Documented working rule                                                                     | Evidence                                                                                      |
| ------------------------- | ------------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Development               | Q08, Q10, Q11 | Contracts, schema, migrations and documentation remain traceable to the version of the code | Typecheck, relevant tests, change review and checking of references                           |
| Operational               | Q05, Q06, Q11 | Configure external services, diagnose failures with an error code and identify dependencies | Configuration and unavailability test; logs without credentials or improper sensitive content |
| Environmental             | Q04, Q11      | Record the versions of the runtime, browsers and platforms that are actually supported      | Reproduce the installation with a lockfile and check each declared environment                |

## External requirements

The reference also cites regulatory, ethical, legislative, accounting and safety categories. They must not all be filled with invented statements. The document identifies what requires a decision by the group and keeps acceptance verifiable.

| Category                   | Handling in the project                                                                                                                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ethical                    | Distinguish editorial content from real people; handle blocking, privacy and solution review without turning a suspicion into proof. Related to Q03 and to the community and evaluation rules.                         |
| Legislative and regulatory | Survey the obligations that apply to the data and to the deployment context with the person responsible for the project. Controls Q01, Q03 and Q06 contribute to protection, but do not certify full compliance.       |
| Accounting                 | Mundinho's coins are an internal game resource. The documentation does not assume payment processing, bookkeeping or conversion into money. Confirm any change of scope before creating requirements of this kind.     |
| Safety (physical)          | The reference distinguishes physical safety from information security. No physical control device or critical safety function was identified in the documented scope. The category remains assessed for applicability. |

## McCall's quality factors

| Dimension in the image | Factor           | Relation to the system                                                                           | Supporting NFRs    |
| ---------------------- | ---------------- | ------------------------------------------------------------------------------------------------ | ------------------ |
| Product operation      | Correctness      | The grading result and the progress update correspond to the contract and to the confirmed state | Q02, Q09           |
| Product operation      | Reliability      | An executor failure or a repeated request is not presented as a new valid completion             | Q02, Q05           |
| Product operation      | Usability        | The user identifies the action, the result and how to recover from a failure                     | Q04, Q12           |
| Product operation      | Integrity        | Access, authorship, participation, private data and rewards are protected on the server          | Q01, Q02, Q03, Q06 |
| Product operation      | Efficiency       | Queries and responses are limited and the cost is measured in a defined environment              | Q07                |
| Product revision       | Maintenance      | The person in charge finds the contract, implementation, rule and test when changing a flow      | Q08, Q10           |
| Product revision       | Flexibility      | Changes to the catalog and to rules preserve history and have traceable impact                   | Q08, Q09           |
| Product revision       | Testability      | Policy functions and services allow success, alternative, error and concurrency to be checked    | Q08, Q11           |
| Product transition     | Portability      | Web and mobile have recorded environments and limits and their own checks                        | Q04, Q11           |
| Product transition     | Reusability      | Domain contracts and policies can be shared without duplicating incompatible rules               | Q08                |
| Product transition     | Interoperability | Database, authentication, executor and clients exchange data through known contracts             | Q05, Q09, Q11      |

## Verification record

For each Q, record the scenario, environment, code version, input, expected result, observed result and evidence. Mark it as met only after checking the criterion. Numeric performance goals have to state load, sample and infrastructure. This review checks documents and models; the existence of a requirement does not replace functional acceptance or measurement in production.

## References provided

- GUEDES, Gilleanes T. A. UML 2: uma abordagem prática. 3rd ed. São Paulo: Novatec, 2018. Basis for the modeling and documentation.
- Image “Tipos de requisitos não funcionais” (Types of non-functional requirements), provided by the group: classification into product, organization and external factors. The image does not include a full bibliographic reference.
- Image “Os Fatores da Qualidade de McCall (CHRISSIS, 2006)” (McCall's quality factors), provided by the group: dimensions and factors transcribed in the table above. The bibliographic note visible in the image is preserved without assuming a title or edition that was not stated.
- Document “exemplo de matriz de rastreabilidade.docx” (example of a traceability matrix), provided by the group: structure of the matrix's six columns.
