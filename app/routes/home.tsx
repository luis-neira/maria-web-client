import { Anchor, Text, Title } from "@mantine/core";
import { Link } from "react-router";
import "./home.css";

export function meta() {
	return [{ title: "Examination of Conscience" }];
}

export default function Home() {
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
				<nav aria-label="Explore">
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
