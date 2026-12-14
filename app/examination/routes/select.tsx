import { Anchor, Button, Stack, Text, Title } from "@mantine/core";
import { useState } from "react";
import { href, Link, useNavigate, useRevalidator } from "react-router";
import type { CatalogOption } from "../api";
import { useExaminationSession } from "./session";
import "./select.css";

export function meta() {
	return [{ title: "Choose your state of life | Examination of Conscience" }];
}

export default function SelectStateOfLife() {
	const { catalog, selection, setSelection } = useExaminationSession();
	const [categoryKey, setCategoryKey] = useState(
		selection?.stateOfLifeCategoryKey,
	);
	const [stateOfLifeKey, setStateOfLifeKey] = useState(selection?.key);
	const { revalidate, state } = useRevalidator();
	const navigate = useNavigate();

	const category = catalog?.categories.find(({ key }) => key === categoryKey);
	const choices = category
		? catalog?.statesOfLife.filter(
				(option) => option.stateOfLifeCategoryKey === category.key,
			)
		: undefined;
	const selected = choices?.find(({ key }) => key === stateOfLifeKey);

	return (
		<Stack gap="lg">
			<div>
				<Title mb="xs">Choose your state of life</Title>
				<Text>
					Your choice helps guide you to reflections for your circumstances.
				</Text>
			</div>
			{!catalog ? (
				<div>
					<Text role="alert">State of life options could not be loaded.</Text>
					<Button
						mt="sm"
						size="md"
						mih="2.75rem"
						autoContrast
						loading={state === "loading"}
						onClick={() => void revalidate()}
					>
						Try again
					</Button>
				</div>
			) : catalog.categories.length === 0 ? (
				<Text>No categories are available.</Text>
			) : (
				<>
					<OptionGroup
						legend="Category"
						name="state-of-life-category"
						options={catalog.categories}
						selectedKey={category?.key}
						onChange={(key) => {
							setCategoryKey(key);
							setStateOfLifeKey(undefined);
							setSelection(undefined);
						}}
					/>
					{choices && (
						<OptionGroup
							legend="State of life"
							name="state-of-life"
							options={choices}
							selectedKey={selected?.key}
							onChange={(key) => {
								setStateOfLifeKey(key);
								setSelection(undefined);
							}}
						>
							{choices.length === 0 && (
								<Text>No states of life are available in this category.</Text>
							)}
						</OptionGroup>
					)}
					<Button
						size="md"
						mih="2.75rem"
						autoContrast
						disabled={!selected}
						onClick={() => {
							if (selected) {
								setSelection(selected.key);
								void navigate(href("/examination/preparation"));
							}
						}}
					>
						Continue
					</Button>
				</>
			)}
			<Anchor component={Link} to={href("/")} w="fit-content">
				Return Home
			</Anchor>
		</Stack>
	);
}

function OptionGroup({
	legend,
	name,
	options,
	selectedKey,
	onChange,
	children,
}: {
	legend: string;
	name: string;
	options: CatalogOption[];
	selectedKey: string | undefined;
	onChange: (key: string) => void;
	children?: React.ReactNode;
}) {
	return (
		<fieldset className="examination-options">
			<legend>{legend}</legend>
			{options.map(({ key, title }) => (
				<label key={key}>
					<input
						type="radio"
						name={name}
						checked={selectedKey === key}
						onChange={() => onChange(key)}
					/>
					{title}
				</label>
			))}
			{children}
		</fieldset>
	);
}
