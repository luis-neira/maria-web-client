import { Anchor, Stack, Title } from "@mantine/core";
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
			<Anchor component={Link} to={href("/")} w="fit-content">
				Return Home
			</Anchor>
		</Stack>
	);
}
