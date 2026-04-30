"use client"

import { useState } from "react"
import Image from "next/image"
import type { Experience } from "@/types"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, Briefcase, ChevronDown, ChevronUp, MapPin } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

type ExperienceNodeProps = {
  experiences: Experience[]
}

export default function ExperienceNode({ experiences }: ExperienceNodeProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>([])

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const formatDate = (date: Date | string | null | undefined) => {
    if (!date) return "Present"
    return new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric" })
  }

  const groupedExperiences = Object.values(
    experiences.reduce<Record<string, { company: string; roles: Experience[] }>>((acc, exp) => {
      if (!acc[exp.company]) {
        acc[exp.company] = { company: exp.company, roles: [] }
      }
      acc[exp.company].roles.push(exp)
      return acc
    }, {}),
  )

  const parseStructuredDescription = (text: string) => {
    const sectionLabels = [
      "Overview",
      "What I built",
      "What I worked on",
      "Responsibilities",
      "Operations",
      "Impact",
      "Notes",
    ]

    return sectionLabels
      .map((label) => {
        const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
        const regex = new RegExp(
          `${escaped}:\\s*(.*?)(?=(?:${sectionLabels
            .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
            .join("|")}):|$)`,
          "i",
        )
        const match = text.match(regex)
        return match ? { label, content: match[1].trim() } : null
      })
      .filter((entry): entry is { label: string; content: string } => entry !== null)
  }

  return (
    <div className="w-full h-full min-h-screen p-4 sm:p-8">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-16">
        <h1 className="text-3xl sm:text-6xl font-bold gradient-text mb-4 sm:mb-6">
          Professional Experience
        </h1>
        <p className="text-lg sm:text-2xl text-muted-foreground">
          My Career Journey
        </p>
      </div>

      {/* No Data Fallback */}
      {experiences.length === 0 ? (
        <div className="flex-1 flex items-center justify-center py-20">
          <p className="text-lg sm:text-2xl text-muted-foreground">
            No experience data available. Add some experiences to your data!
          </p>
        </div>
      ) : (
        <div className="space-y-6 sm:space-y-8">
          {groupedExperiences.map((group, idx) => {
            const groupId = group.company
            const isExpanded = expandedIds.includes(groupId)
            const firstRole = group.roles[0]
            const groupStart = group.roles.reduce((earliest, role) => {
              const current = new Date(role.startDate).getTime()
              return current < earliest ? current : earliest
            }, Number.POSITIVE_INFINITY)
            const groupEndCandidates = group.roles
              .map((role) => role.endDate)
              .filter((endDate): endDate is Date | string => endDate !== null && endDate !== undefined)
              .map((endDate) => new Date(endDate).getTime())
            const groupEnd = groupEndCandidates.length > 0 ? Math.max(...groupEndCandidates) : null

            return (
              <motion.div
                key={groupId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-4 sm:p-8 rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl transition-all cursor-pointer"
                onClick={() => toggleExpand(groupId)}
              >
                {/* Summary Row */}
                <div className="flex flex-col sm:flex-row sm:justify-between items-start mb-4 sm:mb-6">
                  {/* Left: Company and high-level timeline */}
                  <div className="flex-1">
                    <h2 className="text-xl sm:text-3xl font-bold mb-2 sm:mb-3 flex items-center">
                      {group.company}
                      <span className="ml-2 sm:ml-4 text-primary">
                        {isExpanded ? (
                          <ChevronUp className="h-6 w-6 sm:h-8 sm:w-8" />
                        ) : (
                          <ChevronDown className="h-6 w-6 sm:h-8 sm:w-8" />
                        )}
                      </span>
                    </h2>
                    <div className="flex items-center text-base sm:text-xl mb-2 sm:mb-3">
                      <Briefcase className="h-5 w-5 sm:h-6 sm:w-6 mr-2 sm:mr-3 text-primary" />
                      {group.roles.length} role{group.roles.length > 1 ? "s" : ""}
                    </div>
                    <div className="flex items-center text-sm sm:text-lg text-muted-foreground">
                      <CalendarDays className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 text-primary/70" />
                      <span>
                        {formatDate(new Date(groupStart))}
                        {" – "}
                        {groupEnd ? formatDate(new Date(groupEnd)) : "Present"}
                      </span>
                    </div>
                  </div>

                  {/* Right: Type Badge */}
                  <Badge
                    variant="secondary"
                    className="mt-3 sm:mt-0 ml-0 sm:ml-6 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-lg bg-gradient-to-r from-primary to-secondary text-white"
                  >
                    {firstRole.type}
                  </Badge>
                </div>

                {/* Expanded Details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="pt-6 border-t border-white/20 space-y-6">
                        {firstRole.image && (
                          <div className="overflow-hidden rounded-xl shadow-lg">
                            <Image
                              src={firstRole.image || "/placeholder.svg"}
                              alt={`${group.company} logo`}
                              width={800}
                              height={320}
                              className="w-full max-h-64 object-contain bg-white/40 dark:bg-black/20 p-4"
                            />
                          </div>
                        )}

                        {group.roles.map((role) => (
                          <div key={role.id} className="rounded-xl border border-white/20 p-4 sm:p-6">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                              <h3 className="text-lg sm:text-2xl font-bold text-primary">{role.position}</h3>
                              <Badge
                                variant="secondary"
                                className="w-fit px-3 py-1 text-xs sm:text-sm bg-gradient-to-r from-primary/80 to-secondary/80 text-white"
                              >
                                {role.type}
                              </Badge>
                            </div>
                            <div className="flex items-center text-sm sm:text-base text-muted-foreground mb-3">
                              <CalendarDays className="h-4 w-4 mr-2 text-primary/70" />
                              <span>
                                {formatDate(role.startDate)} – {formatDate(role.endDate)}
                              </span>
                            </div>
                            {(() => {
                              const structuredSections = parseStructuredDescription(role.description)
                              if (structuredSections.length > 0) {
                                return (
                                  <div className="mb-4 space-y-3">
                                    {structuredSections.map((section) => (
                                      <div key={section.label} className="rounded-lg border border-border/60 p-3">
                                        <h4 className="text-sm font-semibold text-primary mb-1">{section.label}</h4>
                                        <p className="text-sm sm:text-base leading-relaxed">{section.content}</p>
                                      </div>
                                    ))}
                                  </div>
                                )
                              }

                              return <p className="text-base sm:text-lg leading-relaxed mb-4">{role.description}</p>
                            })()}

                            {role.location && (
                              <div className="flex items-start mb-4">
                                <MapPin className="h-5 w-5 mr-2 mt-0.5 text-primary" />
                                <div>
                                  <h4 className="text-sm font-semibold text-primary">Location</h4>
                                  <p className="text-sm sm:text-base">{role.location}</p>
                                </div>
                              </div>
                            )}

                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
