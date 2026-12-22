"use client"

import CompanyGamesClient from '@/components/games/CompanyGamesClient'
import type { ReactNode } from "react"
import { GraduationCap } from 'lucide-react'

const CognizantGamesClient = ({ children }: { children: ReactNode }) => (
    <CompanyGamesClient
        title="Cognizant Game-Based Aptitude Practice"
        description="Practise for the Cognizant (CTS) GenC gaming round. Read a free guide for each game, then play timed rounds for reasoning, memory and communication."
        badgeIcon={GraduationCap}
        badgeText="GenC Elevate Prep"
        footerText="Updated for Cognizant 2026 Placement Season"
    >
        {children}
    </CompanyGamesClient>
)

export default CognizantGamesClient
