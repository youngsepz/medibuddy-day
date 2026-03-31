"use client"

import { createContext, useContext, useState } from "react"

export type Patient = "Seper Rohani" | "Brady Thompson" | "Simon Minshall"

// Helper to generate 90 days of chart data with random missed doses
function generateChartData(med1: string, med2: string, missRate1 = 0.08, missRate2 = 0.06) {
  const data = []
  const start = new Date("2024-04-01")
  for (let i = 0; i < 90; i++) {
    const date = new Date(start)
    date.setDate(start.getDate() + i)
    data.push({
      date: date.toISOString().split("T")[0],
      [med1]: Math.random() > missRate1 ? 1 : 0,
      [med2]: Math.random() > missRate2 ? 1 : 0,
    })
  }
  return data
}

export const patientData: Record<Patient, {
  adherence: string
  adherenceTrend: string
  adherenceUp: boolean
  dosesLeft: number
  daysRemaining: number
  dosesTrend: string
  medications: { name: string; doses: number; days: number }[]
  chartMed1: string
  chartMed2: string
  chartData: { date: string; [key: string]: string | number }[]
}> = {
  "Seper Rohani": {
    adherence: "25/31",
    adherenceTrend: "+12.5%",
    adherenceUp: true,
    dosesLeft: 40,
    daysRemaining: 20,
    dosesTrend: "-20%",
    medications: [
      { name: "Tenormin 10mg", doses: 24, days: 24 },
      { name: "Hydrochlorothiazide 5mg", doses: 16, days: 16 },
    ],
    chartMed1: "tenormin",
    chartMed2: "hydrochlorothiazide",
    chartData: generateChartData("tenormin", "hydrochlorothiazide", 0.08, 0.06),
  },
  "Brady Thompson": {
    adherence: "18/31",
    adherenceTrend: "-8.2%",
    adherenceUp: false,
    dosesLeft: 22,
    daysRemaining: 11,
    dosesTrend: "-15%",
    medications: [
      { name: "Metformin 500mg", doses: 12, days: 12 },
      { name: "Lisinopril 10mg", doses: 10, days: 10 },
    ],
    chartMed1: "metformin",
    chartMed2: "lisinopril",
    chartData: generateChartData("metformin", "lisinopril", 0.25, 0.2),
  },
  "Simon Minshall": {
    adherence: "30/31",
    adherenceTrend: "+3.1%",
    adherenceUp: true,
    dosesLeft: 60,
    daysRemaining: 30,
    dosesTrend: "+5%",
    medications: [
      { name: "Atorvastatin 20mg", doses: 30, days: 30 },
      { name: "Amlodipine 5mg", doses: 30, days: 30 },
    ],
    chartMed1: "atorvastatin",
    chartMed2: "amlodipine",
    chartData: generateChartData("atorvastatin", "amlodipine", 0.02, 0.01),
  },
}

const PatientContext = createContext<{
  selected: Patient
  setSelected: (p: Patient) => void
}>({ selected: "Seper Rohani", setSelected: () => {} })

export function PatientProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<Patient>("Seper Rohani")
  return (
    <PatientContext.Provider value={{ selected, setSelected }}>
      {children}
    </PatientContext.Provider>
  )
}

export const usePatient = () => useContext(PatientContext)