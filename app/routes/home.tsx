import { Anchor, Text, Title } from "@mantine/core";
import { type FocusEvent, type KeyboardEvent, useState } from "react";
import { Link } from "react-router";
import "./home.css";

export function meta() {
	return [{ title: "Examination of Conscience" }];
}

export default function Home() {
	const [focusPriority, setFocusPriority] = useState(false);

	function handleMenuFocus() {
		setFocusPriority(true);
	}

	function handleMenuBlur(event: FocusEvent<HTMLElement>) {
		if (!event.currentTarget.contains(event.relatedTarget)) {
			setFocusPriority(false);
		}
	}

	function handleMenuMouseOver() {
		setFocusPriority(false);
	}

	function handleMenuMouseLeave() {
		setFocusPriority(true);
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
		<section className="home" aria-labelledby="home-title">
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
					className="home-menu"
					onKeyDown={handleMenuKeyDown}
					onFocus={handleMenuFocus}
					onBlur={handleMenuBlur}
					onMouseOver={handleMenuMouseOver}
					onMouseLeave={handleMenuMouseLeave}
					data-focus-priority={focusPriority || undefined}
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
