# Sequences and responsibilities in Portuguese

In the diagrams, participants, messages and conditions are presented in Portuguese. The real names of functions and files appear only in the correspondence with the code. Calls and response notes are editable elements in Astah. A full reading includes the success, alternatives and failures described in the catalog and in the conditions of each sequence.

## SQ01 — Submit a lesson step

![Submit a lesson step](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ01%20Submeter%20etapa%20de%20li%C3%A7%C3%A3o.png)

Participants: Student, Lesson interface, Attempt route, Activity evaluator, Progress service, Database.

Conditions and context: Condition: Executor unavailable; Alternative: test mode; Alternative: submission for confirmation; Condition: First eligible correct answer; Alternative: Repetition or mistake.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ02 — Run and submit an exercise

![Run and submit an exercise](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ02%20Executar%20e%20submeter%20exerc%C3%ADcio.png)

Participants: Student, Exercise route, Repository, Case evaluator, Executor, Database.

Conditions and context: Condition: Preview; Alternative: Valid submission for Persistence.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ03 — Reconcile and verify a credential

![Reconcile and verify a credential](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ03%20Reconciliar%20e%20verificar%20credencial.png)

Participants: Holder, Credential flow, Credential repository, Database, User.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ04 — Publish and consult the feed

![Publish and consult the feed](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ04%20Publicar%20e%20consultar%20fluxo%20de%20publica%C3%A7%C3%B5es.png)

Participants: Author, Editor, Posts route, Post service, Database.

Conditions and context: Condition: Repeated request; Alternative: New request.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ05 — Send a message and retrieve the history

![Send a message and retrieve the history](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ05%20Enviar%20mensagem%20e%20recuperar%20hist%C3%B3rico.png)

Participants: Sender, Messages route, Block control, Database, Notification service.

Conditions and context: Condition: Later notification failure; Alternative: Notification created.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ06 — Claim the daily chest

![Claim the daily chest](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ06%20Resgatar%20ba%C3%BA%20di%C3%A1rio.png)

Participants: Player, World interface, World route, World service, Database.

Conditions and context: Condition: New eligible receipt; Alternative: Already claimed.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ07 — Invite and enter the arena

![Invite and enter the arena](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ07%20Convidar%20e%20entrar%20na%20arena.png)

Participants: Host, Arena route, Database, Friend.

Conditions and context: Condition: Eligible admission; Alternative: Invalid invitation or access.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ08 — Turn between players with an exercise

![Turn between players with an exercise](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ08%20Turno%20entre%20jogadores%20com%20exerc%C3%ADcio.png)

Participants: Player, Arena interface, Arena service, Pure rules, Executor, Database.

Conditions and context: Condition: Direct attack; Alternative: Exercise necessary; Condition: Submission still eligible; Alternative: Turn changed or preview only.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ09 — Judge and close a competitive duel

![Judge and close a competitive duel](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ09%20Julgar%20e%20encerrar%20duelo%20competitivo.png)

Participants: Participant, Solution route, Judge and executor, Resolution policy, Persistence of the decision, Database.

Conditions and context: Condition: Requires human review; Alternative: Automatic or deadline closing.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ10 — Give a human verdict

![Give a human verdict](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ10%20Emitir%20parecer%20humano.png)

Participants: Evaluator, Evaluation adapter, Evaluator service, Database.

Conditions and context: Condition: Not authorized; Alternative: Eligible contract.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ11 — Apply and move through recruiting

![Apply and move through recruiting](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ11%20Candidatar%20e%20mover%20no%20recrutamento.png)

Participants: Candidate, Job routes, Job service, Database, Manager, check access to the company.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ12 — Register for an event with a limit

![Register for an event with a limit](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ12%20Inscrever%20em%20evento%20com%20limite.png)

Participants: User, Registration route, Event service, Database.

Conditions and context: Condition: Already takes part; Alternative: Closed, full or insufficient level; Alternative: Eligible.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ01-A — Receive and grade an answer

![Receive and grade an answer](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ01-A%20Receber%20e%20avaliar%20resposta.png)

Participants: Interface, Application route, Access control, Activity evaluator.

Conditions and context: Slice of the sequence; see the correspondence with the code.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ01-B — Separate preview from submission

![Separate preview from submission](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ01-B%20Separar%20pr%C3%A9via%20de%20submiss%C3%A3o.png)

Participants: Application route, Interface, Progress service.

Conditions and context: Slice of the sequence; see the correspondence with the code.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ01-C — Credit the first completion

![Credit the first completion](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ01-C%20Creditar%20primeira%20conclus%C3%A3o.png)

Participants: Progress service, Database.

Conditions and context: Slice of the sequence; see the correspondence with the code.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ11-A — Authorize publishing a job

![Authorize publishing a job](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ11-A%20Autorizar%20publica%C3%A7%C3%A3o%20de%20vaga.png)

Participants: Interface, Application route, Access control, Job service.

Conditions and context: Slice of the sequence; see the correspondence with the code.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ11-B — Write the job and its stages

![Write the job and its stages](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ11-B%20Gravar%20vaga%20e%20etapas.png)

Participants: Job service, Database.

Conditions and context: Slice of the sequence; see the correspondence with the code.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ11-C — Confirm publishing

![Confirm publishing](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ11-C%20Confirmar%20publica%C3%A7%C3%A3o.png)

Participants: Interface, Application route.

Conditions and context: Slice of the sequence; see the correspondence with the code.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ11-D — Record an application

![Record an application](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ11-D%20Registrar%20candidatura.png)

Participants: Application route, Job service, Database.

Conditions and context: Slice of the sequence; see the correspondence with the code.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ11-E — Check management of the application

![Check management of the application](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ11-E%20Conferir%20gest%C3%A3o%20da%20candidatura.png)

Participants: Application route, Access control, Database, Job service.

Conditions and context: Slice of the sequence; see the correspondence with the code.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ11-F — Update and notify

![Update and notify](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ11-F%20Atualizar%20e%20notificar.png)

Participants: Job service, Database, Notification service, Application route.

Conditions and context: Slice of the sequence; see the correspondence with the code.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).

## SQ13 — Publish a company job

![Publish a company job](../../laboratorio-engenharia-software/revisao-seminario-2026-11-03/diagramas/astah-export/Stacklyst-modelos-atualizados/04%20Sequ%C3%AAncias%20e%20recortes/SQ13%20Publicar%20vaga%20da%20empresa.png)

Participants: Recruiter, Recruiter panel, Job publishing route, Authorization control, Database.

Conditions and context: No session: deny access; No role or link: deny publishing; Invalid payload: return validation without creating a job.

The scenario and the rules are detailed in the [consolidated catalog](catalogo-academico.md) and in the [commented code notebook](codigo-comentado.md).
