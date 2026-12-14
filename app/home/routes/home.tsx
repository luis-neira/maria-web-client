import { Anchor, Text, Title } from "@mantine/core";
import { useState } from "react";
import { href, Link } from "react-router";
import "./home.css";

export function meta() {
	return [{ title: "Examination of Conscience" }];
}

export default function Home() {
	const [interacted, setInteracted] = useState(false);

	return (
		<section className="home home-entering" aria-labelledby="home-title">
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
						interacted ? "home-menu home-menu-interacted" : "home-menu"
					}
					onFocus={() => setInteracted(true)}
					onPointerEnter={() => setInteracted(true)}
				>
					<Anchor
						component={Link}
						to={href("/examination")}
						className="home-link"
						viewTransition
					>
						<span aria-hidden="true">†</span>
						<span>Begin Examination</span>
						<span aria-hidden="true">†</span>
					</Anchor>
				</nav>
			</div>
		</section>
	);
}
