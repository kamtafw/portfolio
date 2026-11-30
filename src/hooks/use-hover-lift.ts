import type { FocusEvent, PointerEvent, RefObject } from "react"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"

/**
 * Hover and keyboard-focus lift.
 *
 * Mark the hit area with data-hover and the element that moves with data-card.
 * The hit area never moves, so the pointer can't fall off an edge and flicker.
 */
export function useHoverLift(scope: RefObject<HTMLElement | null>) {
	const { contextSafe } = useGSAP({ scope })

	const highlight = contextSafe((active: Element | null) => {
		const reduced = !window.matchMedia(MOTION_OK).matches

		scope.current?.querySelectorAll("[data-hover]").forEach((item) => {
			gsap.to(item.querySelectorAll("[data-card]"), {
				y: item === active && !reduced ? -4 : 0,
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
			onPointerLeave: () => highlight(null),
			onFocus: (event: FocusEvent<HTMLElement>) => highlight(event.currentTarget),
			onBlur: () => highlight(null),
		},
	}
}
