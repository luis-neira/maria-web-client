import { Anchor, Stack, Text, Title } from "@mantine/core";
import { useEffect, useRef } from "react";
import { href, Link, Navigate } from "react-router";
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
		<Stack gap="lg">
			<Title ref={heading} tabIndex={-1}>
				Spiritual preparation
			</Title>
			<Text>
				Come, Holy Spirit, fill the hearts of Thy faithful and enkindle in them
				the fire of Thy love.
			</Text>
			<Text>
				Be still for a moment, and invite the Holy Spirit to guide you. As you
				journey through these questions, take the time you need. Look honestly
				into your heart, and remember that God’s mercy is greater than any
				burden you carry.
			</Text>
			<Text>
				<span aria-hidden="true">🔖 </span>When a question speaks to your heart,
				you may use the bookmark symbol to keep it for reflection. It is simply
				a private reminder, never a judgment or an admission of sin.
			</Text>
			<Anchor component={Link} to={href("/examination/common")}>
				Continue to the examination
			</Anchor>
			<Anchor component={Link} to={href("/")} w="fit-content">
				Return Home
			</Anchor>
		</Stack>
	);
}
