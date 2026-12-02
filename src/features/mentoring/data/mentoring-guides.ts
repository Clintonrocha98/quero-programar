export type Role = 'mentor' | 'mentee'

export interface StepAheadExample {
  id: string
  topic: string
  behind: string
  ahead: string
  sentence: string
}

export const stepAheadExamples: [StepAheadExample, ...StepAheadExample[]] = [
  {
    id: 'internship',
    topic: 'Primeiro estágio',
    behind: 'Ainda está mandando currículo',
    ahead: 'Conseguiu o primeiro estágio',
    sentence: 'Quem conseguiu o primeiro estágio pode ajudar quem ainda está mandando currículo.',
  },
  {
    id: 'project',
    topic: 'Primeiro projeto',
    behind: 'Travou no meio do projeto',
    ahead: 'Terminou o primeiro projeto',
    sentence: 'Quem terminou o primeiro projeto pode ajudar quem travou no meio do seu.',
  },
  {
    id: 'career',
    topic: 'Começo de carreira',
    behind: 'Está começando agora',
    ahead: 'Júnior com algum tempo de carreira',
    sentence: 'Uma pessoa júnior com algum tempo de carreira pode ajudar muito quem está começando agora.',
  },
]

export const openFrequency =
  'Não existe número certo de sessões. Vocês decidem juntos a frequência, a duração e até quando faz sentido continuar.'
