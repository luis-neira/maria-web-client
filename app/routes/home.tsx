import { Anchor, Text, Title } from "@mantine/core";
import {
	type FocusEvent,
	type KeyboardEvent,
	useLayoutEffect,
	useReducer,
	useRef,
} from "react";
import { Link } from "react-router";
import "./home.css";

export function meta() {
	return [{ title: "Examination of Conscience" }];
}

type MenuEvent = "focus" | "blur" | "mouseover" | "mouseleave";

function menuReducer(
	state: { focusPriority: boolean; interacted: boolean },
	event: MenuEvent,
) {
	switch (event) {
		case "focus":
		case "mouseleave":
			return { focusPriority: true, interacted: true };
		case "mouseover":
			return { focusPriority: false, interacted: true };
		case "blur":
			return { ...state, focusPriority: false };
	}
}

export default function Home() {
	const [menu, dispatchMenu] = useReducer(menuReducer, {
		focusPriority: false,
		interacted: false,
	});
	const homeRef = useRef<HTMLElement>(null);

	useLayoutEffect(() => {
		try {
			if (sessionStorage.getItem("home-entrance-played") === null) {
				sessionStorage.setItem("home-entrance-played", "1");
				homeRef.current?.classList.add("home-entering");
			}
		} catch {
			// Storage can be unavailable; leave the page immediately visible.
		}
	}, []);

	function handleMenuFocus() {
		dispatchMenu("focus");
	}

	function handleMenuBlur(event: FocusEvent<HTMLElement>) {
		if (!event.currentTarget.contains(event.relatedTarget)) {
			dispatchMenu("blur");
		}
	}

	function handleMenuMouseOver() {
		dispatchMenu("mouseover");
	}

	function handleMenuMouseLeave() {
		dispatchMenu("mouseleave");
	}

	function handleMenuKeyDown(event: KeyboardEvent<HTMLElement>) {
		if (
			(event.key !== "ArrowDown" && event.key !== "ArrowUp") ||
			event.altKey ||
			event.ctrlKey ||
			event.metaKey ||
			event.shiftKey ||
			!(event.target instanceof HTMLAnchorElement)
		) {
			return;
		}

		const links = Array.from(
			event.currentTarget.querySelectorAll<HTMLAnchorElement>(
				"a.home-link[href]",
			),
		);
		const index = links.indexOf(event.target);
		if (index === -1) return;
		event.preventDefault();
		const next = event.key === "ArrowDown" ? index + 1 : index - 1;
		links[next]?.focus();
	}

	return (
		<section ref={homeRef} className="home" aria-labelledby="home-title">
			<div className="home-content">
				<Text className="home-greeting">Pax vobiscum</Text>
				<Title id="home-title" className="home-title">
					Examination of Conscience
				</Title>
				<Text component="p" className="home-welcome">
					Of all the journeys you may undertake, none is greater than the
					journey toward God.
				</Text>
				<Text component="p" className="home-description">
					A Catholic guide to examining your conscience in the light of the
					faith.
				</Text>
				<div className="home-separator" aria-hidden="true">
					<span />
				</div>
				<nav
					aria-label="Explore"
					className={
						menu.interacted ? "home-menu home-menu-interacted" : "home-menu"
					}
					onKeyDown={handleMenuKeyDown}
					onFocus={handleMenuFocus}
					onBlur={handleMenuBlur}
					onMouseOver={handleMenuMouseOver}
					onMouseLeave={handleMenuMouseLeave}
					data-focus-priority={menu.focusPriority || undefined}
				>
					<Anchor component={Link} to="/commandments" className="home-link">
						<span aria-hidden="true">†</span>
						<span>The Ten Commandments</span>
						<span aria-hidden="true">†</span>
					</Anchor>
				</nav>
			</div>
		</section>
	);
}
