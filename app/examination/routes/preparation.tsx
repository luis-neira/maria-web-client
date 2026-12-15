import { Anchor, Stack, Text, Title } from "@mantine/core";
import { useEffect, useRef } from "react";
import { href, Link, Navigate } from "react-router";
import styles from "./preparation.module.css";
import { useExaminationSession } from "./session";

export function meta() {
	return [{ title: "Spiritual preparation | Examination of Conscience" }];
}

export default function SpiritualPreparation() {
	const { confirmedStateOfLifeKey } = useExaminationSession();
	const heading = useRef<HTMLHeadingElement>(null);

	useEffect(() => {
		heading.current?.focus();
	}, []);

	if (confirmedStateOfLifeKey === undefined) {
		return <Navigate to={href("/")} replace />;
	}

	return (
		<Stack gap="lg" className={styles.preparation}>
			<Title ref={heading} tabIndex={-1}>
				Spiritual preparation
			</Title>
			<div className={styles.ornament} aria-hidden="true">
				<span />
			</div>
			<Text className={styles.prayer}>
				Come, Holy Ghost, fill the hearts of Thy faithful and kindle in them the
				fire of Thy love.
			</Text>
			<Text>
				Be still for a moment, and invite the Holy Spirit to guide you. As you
				journey through these questions, take the time you need. Look honestly
				into your heart, and remember that God’s mercy is greater than any
				burden you carry.
			</Text>
			<Text className={styles.guidance}>
				<svg aria-hidden="true" viewBox="0 0 24 28" className={styles.bookmark}>
					<path
						d="M5 3H19V24L12 19 5 24Z"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						strokeLinejoin="round"
					/>
				</svg>
				When a question speaks to your heart, you may use the bookmark symbol to
				keep it for reflection. It is simply a private reminder, never a
				judgment or an admission of sin.
			</Text>
			<Anchor
				className={styles.primary}
				component={Link}
				to={href("/examination/common")}
			>
				Continue to the examination
			</Anchor>
			<Anchor component={Link} to={href("/examination")}>
				Change state of life
			</Anchor>
			<Anchor component={Link} to={href("/")}>
				Return Home
			</Anchor>
		</Stack>
	);
}
