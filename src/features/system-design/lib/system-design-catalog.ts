import {
  systemDesignModules,
  plannedSystemDesignTopics,
  systemDesignTopics,
  type SystemDesignModuleId,
  type SystemDesignLevelId,
  type SystemDesignTopicSlug,
} from '@/data/system-design'

export interface TopicGroup {
  module: SystemDesignModuleId
  title: string
  published: SystemDesignTopicSlug[]
  planned: string[]
}

const moduleOrder = Object.keys(systemDesignModules) as SystemDesignModuleId[]

export const topicsInOrder = (Object.keys(systemDesignTopics) as SystemDesignTopicSlug[]).sort(
  (a, b) => moduleOrder.indexOf(systemDesignTopics[a].module) - moduleOrder.indexOf(systemDesignTopics[b].module),
)

export const topicGroups: TopicGroup[] = moduleOrder.map((module) => ({
  module,
  title: systemDesignModules[module],
  published: topicsInOrder.filter((slug) => systemDesignTopics[slug].module === module),
  planned: plannedSystemDesignTopics
    .filter((plannedTopic) => plannedTopic.module === module)
    .map((plannedTopic) => plannedTopic.title),
}))

export function nextTopic(slug: SystemDesignTopicSlug): SystemDesignTopicSlug | undefined {
  return topicsInOrder[topicsInOrder.indexOf(slug) + 1]
}

export function firstTopicOfLevel(level: SystemDesignLevelId): SystemDesignTopicSlug | undefined {
  return topicsInOrder.find((slug) => systemDesignTopics[slug].level === level)
}
