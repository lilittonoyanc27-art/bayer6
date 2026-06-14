/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Example {
  es: string;
  hy: string;
}

export interface Usage {
  title: string;
  explanation: string;
  examples: Example[];
}

export interface PrepositionItem {
  id: string;
  spanish: string;
  armenian: string;
  description: string;
  usages: Usage[];
}

export interface VerbExpressionItem {
  id: string;
  verb: string;
  translation: string;
  exampleEs: string;
  exampleHy: string;
  tip: string;
}

export interface QuizQuestion {
  id: string;
  sentence: string; // e.g. "Voy _____ España."
  correctAnswer: string; // "a"
  options: string[]; // ["a", "en", "de", "con"]
  translationHy: string; // "Ես գնում եմ Իսպանիա։"
  explanation: string; // "Շարժում և ուղղություն դեպի երկիր/քաղաք ցույց տալու համար օգտագործվում է 'a' նախդիրը։"
  preposition: string; // "a"
}

export interface PrepositionDifference {
  id: string;
  title: string;
  leftTitle: string;
  rightTitle: string;
  leftDesc: string;
  rightDesc: string;
  comparisonPoints: {
    leftEs: string;
    leftHy: string;
    rightEs: string;
    rightHy: string;
    context: string;
  }[];
}
