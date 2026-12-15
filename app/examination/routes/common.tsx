import { Anchor, Button, Group, Stack, Text, Title } from "@mantine/core";
import type { ChangeEvent, MouseEvent } from "react";
import { href, Link, Navigate } from "react-router";
import styles from "./common.module.css";
import { useExaminationSession } from "./session";

export default function CommonExamination() {
	const {
		confirmedStateOfLifeKey,
		content,
		contentStatus,
		onContentRetry,
		navigation,
		onCollectionSelected,
		onSectionOpened,
		onSectionsOpened,
		onCollectionsOpened,
	} = useExaminationSession();
	const { collectionIndex, sectionIndex, visited } = navigation;
	if (!confirmedStateOfLifeKey) return <Navigate to={href("/")} replace />;

	const collection =
		collectionIndex === undefined ? undefined : content?.[collectionIndex];
	const section =
		sectionIndex === undefined ? undefined : collection?.sections[sectionIndex];

	function openSection(index: number) {
		onSectionOpened(index);
	}
	function handleCollection(event: MouseEvent<HTMLButtonElement>) {
		onCollectionSelected(Number(event.currentTarget.value));
	}
	function handleSection(event: MouseEvent<HTMLButtonElement>) {
		openSection(Number(event.currentTarget.value));
	}
	function handleSectionSelect(event: ChangeEvent<HTMLSelectElement>) {
		openSection(Number(event.currentTarget.value));
	}
	function handlePrevious() {
		if (sectionIndex !== undefined && sectionIndex > 0)
			openSection(sectionIndex - 1);
	}
	function handleNext() {
		if (
			sectionIndex !== undefined &&
			collection &&
			sectionIndex < collection.sections.length - 1
		)
			openSection(sectionIndex + 1);
	}
	function handleOverview() {
		onSectionsOpened();
	}
	function handleCollections() {
		onCollectionsOpened();
	}

	return (
		<Stack gap="lg">
			{collection ? (
				<Title>The Common Examination of Conscience</Title>
			) : (
				<>
					<Text className={styles.eyebrow}>The journey ahead</Text>
					<Title>Your Examination</Title>
					<Text className={styles.introduction}>
						Consider your love of God and the life entrusted to you.
					</Text>
				</>
			)}
			{contentStatus === "loading" && (
				<Text role="status">Loading examination content…</Text>
			)}
			{contentStatus === "error" && (
				<div>
					<Text role="alert">The examination content could not be loaded.</Text>
					<Button onClick={onContentRetry}>Try again</Button>
				</div>
			)}
			{content && !collection && (
				<div className={styles.collectionList}>
					{content.map((item, index) => (
						<button
							type="button"
							key={item.title}
							value={index}
							onClick={handleCollection}
							className={styles.collectionRow}
							aria-labelledby={`collection-title-${index}`}
							aria-describedby={`collection-description-${index}`}
						>
							<span className={styles.ordinal} aria-hidden="true">
								{["I", "II", "III", "IV"][index] ?? index + 1}.
							</span>
							<span>
								<span id={`collection-title-${index}`}>{item.title}</span>
								<span
									id={`collection-description-${index}`}
									className={styles.collectionDescription}
								>
									{item.description}
								</span>
							</span>
							<span className={styles.chevron} aria-hidden="true">
								›
							</span>
						</button>
					))}
				</div>
			)}
			{collection && (
				<>
					<Title order={2}>{collection.title}</Title>
					<Button variant="subtle" onClick={handleCollections}>
						Choose another collection
					</Button>
					{!section && (
						<>
							{collection.questions?.map((question) => (
								<Text key={question.id}>{question.text}</Text>
							))}
							{collection.sections.length > 0 && <Text>Choose a section.</Text>}
							{collection.sections.map((item, index) => (
								<Button
									key={item.title}
									value={index}
									variant="light"
									onClick={handleSection}
								>
									{item.title}
									{visited.includes(`${collectionIndex}:${index}`)
										? " — Visited"
										: ""}
								</Button>
							))}
						</>
					)}
					{section && (
						<>
							<label>
								Section{" "}
								<select value={sectionIndex} onChange={handleSectionSelect}>
									{collection.sections.map((item, index) => (
										<option key={item.title} value={index}>
											{item.title}
											{visited.includes(`${collectionIndex}:${index}`)
												? " — Visited"
												: ""}
										</option>
									))}
								</select>
							</label>
							<Button variant="subtle" onClick={handleOverview}>
								All sections
							</Button>
							<Title order={3}>{section.title}</Title>
							{section.citation && <Text>{section.citation}</Text>}
							{section.questions.map((question) => (
								<Text key={question.id}>{question.text}</Text>
							))}
							<Group>
								<Button onClick={handlePrevious} disabled={sectionIndex === 0}>
									Previous
								</Button>
								<Button
									onClick={handleNext}
									disabled={sectionIndex === collection.sections.length - 1}
								>
									Next
								</Button>
							</Group>
						</>
					)}
				</>
			)}
			<Anchor component={Link} to={href("/examination/preparation")}>
				Return to preparation
			</Anchor>
		</Stack>
	);
}
