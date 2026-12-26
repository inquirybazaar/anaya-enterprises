import AboutCTA from '@/components/About/AboutCTA'
import AboutHero from '@/components/About/AboutHero'
import AboutStory from '@/components/About/AboutStory'
import AnimatedOurStory from '@/components/About/AnimatedOurStory'
import CurvedProcess from '@/components/About/CurvedProcess'
import MissionVision from '@/components/About/MissionVision'
import React from 'react'

export default function About() {
  return (
    <>
    <AboutHero/>
    <AboutStory/>
    <CurvedProcess/>
    <AnimatedOurStory/>
    <MissionVision/>
    <AboutCTA/>
    </>
  )
}
