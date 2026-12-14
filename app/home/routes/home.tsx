import { Anchor, Text, Title } from "@mantine/core";
import { useState } from "react";
import { href, Link } from "react-router";
import styles from "./home.module.css";

export function meta() {
	return [{ title: "Examination of Conscience" }];
}

export default function Home() {
	const [interacted, setInteracted] = useState(false);

	return (
		<section
			className={`${styles.home} ${styles["home-entering"]}`}
			data-home
			aria-labelledby="home-title"
		>
			<div className={styles["home-content"]}>
				<Text className={styles["home-greeting"]}>Pax vobiscum</Text>
				<Title id="home-title" className={styles["home-title"]}>
					Examination of Conscience
				</Title>
				<Text component="p" className={styles["home-welcome"]}>
					Of all the journeys you may undertake, none is greater than the
					journey toward God.
				</Text>
				<Text component="p" className={styles["home-description"]}>
					A Catholic guide to examining your conscience in the light of the
					faith.
				</Text>
				<div className={styles["home-separator"]} aria-hidden="true">
					<span />
				</div>
				<nav
					aria-label="Explore"
					className={
						interacted
							? `${styles["home-menu"]} ${styles["home-menu-interacted"]}`
							: styles["home-menu"]
					}
					onFocus={() => setInteracted(true)}
					onPointerEnter={() => setInteracted(true)}
				>
					<Anchor
						component={Link}
						to={href("/examination")}
						className={styles["home-link"]}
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
