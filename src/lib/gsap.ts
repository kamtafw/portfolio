import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

// register once here, and import GSAP from this file everywhere else.
gsap.registerPlugin(useGSAP, ScrollTrigger)

export const MOTION_OK = "(prefers-reduced-motion: no-preference)"

export { gsap, ScrollTrigger, useGSAP }
