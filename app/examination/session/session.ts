import type { Question } from "../services/examination-content";

export type MarkedReflection = {
	key: string;
	question: Question;
	examination: { key: string; title: string };
	section: { key: string; title: string };
};

export type Session = {
	confirmedStateOfLifeKey: string;
	marks: MarkedReflection[];
	visitedExaminations: string[];
	visitedSections: string[];
};

export type ExaminationSession = {
	getSnapshot: () => Session | undefined;
	subscribe: (listener: () => void) => () => void;
	confirmSelection: (key: string) => void;
	clear: () => void;
	toggleMark: (reflection: MarkedReflection) => void;
	visitExamination: (key: string) => void;
	visitSection: (key: string) => void;
};
