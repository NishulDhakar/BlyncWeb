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
        gradientColor="via-blue-500/5"
        blobTopClass="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]"
        blobBottomClass="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[140px]"
    >
        {children}
    </CompanyGamesClient>
)

export default CognizantGamesClient
