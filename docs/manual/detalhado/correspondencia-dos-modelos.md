# Correspondence between the models and the implementation

The Portuguese names used in the diagrams are domain concepts and responsibilities. The conceptual operations do not claim that there is a TypeScript function with the same spelling. This table locates the real models and contracts for reading the code.

| Class in the diagram                    | Technical reference              |
| --------------------------------------- | -------------------------------- |
| User                                    | User                             |
| Trail (Trilha)                          | src/lib/learning                 |
| Lesson                                  | src/lib/learning/catalog.ts      |
| Activity (Atividade)                    | Quiz / Exercise                  |
| Attempt (Tentativa)                     | QuizAttempt / ExerciseSubmission |
| Credential (Credencial)                 | LearningCredential               |
| Duel (Duelo)                            | Duel                             |
| Solution (Solução)                      | DuelSubmission                   |
| Verdict (Parecer)                       | DuelEvaluation                   |
| Evaluator profile (Perfil de avaliador) | EvaluatorProfile                 |
| Post (Publicação)                       | Post                             |
| Comment (Comentário)                    | Answer                           |
| Profile                                 | User / ProfileCustomization      |
| Company (Empresa)                       | Company                          |
| Job (Vaga)                              | Job                              |
| Selection stage (Etapa da seleção)      | JobRecruitmentStage              |
| Application (Candidatura)               | JobApplication                   |
| Event (Evento)                          | Event                            |
| Registration (Inscrição)                | EventParticipant                 |
| Event challenge (Desafio de evento)     | EventChallenge                   |
| Message (Mensagem)                      | Message                          |
| Notification (Notificação)              | Notification                     |
| Preference (Preferência)                | User metadata / MobileState      |

## Relational tables

| Name in Portuguese                         | Prisma model              |
| ------------------------------------------ | ------------------------- |
| User                                       | User                      |
| Language progress (Progresso da linguagem) | LanguageTrail             |
| Activity (Atividade)                       | Quiz                      |
| Attempt (Tentativa)                        | QuizAttempt               |
| Credential (Credencial)                    | LearningCredential        |
| Post (Publicação)                          | Post                      |
| Comment (Comentário)                       | Answer                    |
| Message (Mensagem)                         | Message                   |
| Notification (Notificação)                 | Notification              |
| Company (Empresa)                          | Company                   |
| Job (Vaga)                                 | Job                       |
| Selection stage (Etapa da seleção)         | JobRecruitmentStage       |
| Application (Candidatura)                  | JobApplication            |
| Duel (Duelo)                               | Duel                      |
| Submitted solution (Solução enviada)       | DuelSubmission            |
| Verdict (Parecer)                          | DuelEvaluation            |
| Evaluator profile (Perfil de avaliador)    | EvaluatorProfile          |
| Event (Evento)                             | Event                     |
| Registration (Inscrição)                   | EventParticipant          |
| Event challenge (Desafio de evento)        | EventChallenge            |
| Personalization (Personalização)           | ProfileCustomization      |
| Earned title (Título conquistado)          | UserProfileAchievement    |
| Available title (Título disponível)        | ProfileAchievementCatalog |
