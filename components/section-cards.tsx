"use client"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { TrendingUpIcon, TrendingDownIcon } from "lucide-react"
import { usePatient, patientData } from "@/components/context/patient-context"

export function SectionCards() {
  const { selected } = usePatient()
  const p = patientData[selected]

  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Adherence this month</CardDescription>
          <CardTitle className="text-7xl font-semibold tabular-nums @[250px]/card:text-4xl">
            {p.adherence}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              {p.adherenceUp ? <TrendingUpIcon /> : <TrendingDownIcon />}
              {p.adherenceTrend}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            {p.adherenceUp ? "Trending up this month" : "Trending down this month"}
            {p.adherenceUp
              ? <TrendingUpIcon className="size-4" />
              : <TrendingDownIcon className="size-4" />}
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Doses Left</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {p.dosesLeft}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              {p.adherenceUp ? <TrendingUpIcon /> : <TrendingDownIcon />}
              {p.dosesTrend}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="text-muted-foreground">{p.daysRemaining} days remaining</div>
        </CardFooter>
      </Card>

      {p.medications.map((med, i) => (
        <Card key={i} className="@container/card">
          <CardHeader>
            <CardDescription>Medication</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {med.name}
            </CardTitle>
            <CardAction>
              <Badge variant="outline" />
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
              {med.doses} doses left
            </div>
            <div className="text-muted-foreground">{med.days} days</div>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}