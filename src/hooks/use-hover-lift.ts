import type { FocusEvent, PointerEvent, RefObject } from "react"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"

/**
 * Hover and keyboard-focus micro-interaction.
 *
 * Mark the hit area with data-hover and the element that moves with data-card.
 * The hit area never moves, so the pointer can't fall off an edge and flicker.
 * An optional [data-panel] fades in behind the active item.
 */
export function useHoverLift(scope: RefObject<HTMLElement | null>, { dimOthers = false } = {}) {
	const { contextSafe } = useGSAP({ scope })

	const highlight = contextSafe((active: Element | null) => {
		const reduced = !window.matchMedia(MOTION_OK).matches

		scope.current?.querySelectorAll("[data-hover]").forEach((item) => {
			const isActive = item === active
			const panel = item.querySelector("[data-panel]")
			if (panel) {
				gsap.to(panel, {
					opacity: isActive ? 1 : 0,
					duration: reduced ? 0 : 0.3,
					overwrite: "auto",
				})
			}
			gsap.to(item.querySelectorAll("[data-card]"), {
				y: isActive && !reduced ? -4 : 0,
				opacity: dimOthers && active && !isActive ? 0.45 : 1,
				duration: reduced ? 0 : 0.3,
				ease: "power2.out",
				overwrite: "auto",
			})
		})
	})

	return {
		itemProps: {
			"data-hover": true,
			onPointerEnter: (event: PointerEvent<HTMLElement>) => {
				if (event.pointerType !== "touch") highlight(event.currentTarget)
			},
			// When dimming, reset on leaving the whole list instead, to avoid flashing in the gaps
			onPointerLeave: dimOthers ? undefined : () => highlight(null),
			onFocus: (event: FocusEvent<HTMLElement>) => highlight(event.currentTarget),
			onBlur: () => highlight(null),
		},
		listProps: { onPointerLeave: () => highlight(null) },
	}
}
