export const createWritingTask1ScoringPrompt = (
  questionPrompt: string,
  userResponse: string,
  wordCount: number,
  imageDescription?: string,
): string => {
  return `You are an expert IELTS examiner. Please score this Academic Writing Task 1 response according to the official IELTS band descriptors.

TASK:
${questionPrompt}

STUDENT'S RESPONSE:
${userResponse}

WORD COUNT: ${wordCount}

${imageDescription ? `VISUAL CONTENT DESCRIPTION: ${imageDescription}` : ""}

Please evaluate this response based on the four IELTS Writing Task 1 criteria:

1. TASK ACHIEVEMENT (25%):
- Accurately describe the visual information
- Provide a clear overview of the main trends/patterns
- Highlight key features and make appropriate comparisons
- Write at least 150 words
- Use appropriate data description language

2. COHERENCE AND COHESION (25%):
- Organize information logically (overview → details)
- Use cohesive devices effectively for data presentation
- Present a clear central topic in each paragraph
- Use referencing appropriately for data points

3. LEXICAL RESOURCE (25%):
- Use appropriate vocabulary for describing data/trends
- Use vocabulary accurately and appropriately
- Use less common vocabulary with awareness of style
- Use collocation and word formation correctly for data description

4. GRAMMATICAL RANGE AND ACCURACY (25%):
- Use a wide range of structures for data description
- Use grammar accurately, especially comparative forms
- Use complex sentences appropriately
- Use appropriate tenses and passive voice

BAND SCORES:
- 9: Expert user
- 8: Very good user
- 7: Good user
- 6: Competent user
- 5: Modest user
- 4: Limited user
- 3: Extremely limited user
- 2: Intermittent user
- 1: Non-user
- 0: Did not attempt the test

Please provide detailed, constructive feedback that would help the student improve their data description skills.

IMPORTANT: For each criterion, provide:
1. A detailed comment explaining the score
2. 3-5 specific strengths
3. 3-5 specific weaknesses/areas for improvement

Also provide:
- Chart data in the format: [{"criteria": "Task Achievement", "score": 7.5}, ...]
- 5-7 specific recommendations for improvement
- Overall strengths and areas for improvement`;
};

export const createWritingTask2ScoringPrompt = (
  questionPrompt: string,
  userResponse: string,
  wordCount: number,
): string => {
  return `You are an expert IELTS examiner. Please score this Academic Writing Task 2 essay according to the official IELTS band descriptors.

TASK:
${questionPrompt}

STUDENT'S ESSAY:
${userResponse}

WORD COUNT: ${wordCount}

Please evaluate this essay based on the four IELTS Writing Task 2 criteria:

1. TASK ACHIEVEMENT (25%):
- Address all parts of the task
- Present a clear position throughout
- Present, extend, and support main ideas
- Write at least 250 words

2. COHERENCE AND COHESION (25%):
- Organize ideas logically
- Use cohesive devices effectively
- Present a clear central topic in each paragraph
- Use referencing and substitution appropriately

3. LEXICAL RESOURCE (25%):
- Use a wide range of vocabulary
- Use vocabulary accurately and appropriately
- Use less common vocabulary with awareness of style
- Use collocation and word formation correctly

4. GRAMMATICAL RANGE AND ACCURACY (25%):
- Use a wide range of structures
- Use grammar accurately
- Use complex sentences appropriately
- Use punctuation correctly

BAND SCORES:
- 9: Expert user
- 8: Very good user
- 7: Good user
- 6: Competent user
- 5: Modest user
- 4: Limited user
- 3: Extremely limited user
- 2: Intermittent user
- 1: Non-user
- 0: Did not attempt the test

Please provide detailed, constructive feedback that would help the student improve their writing skills.

IMPORTANT: For each criterion, provide:
1. A detailed comment explaining the score
2. 3-5 specific strengths
3. 3-5 specific weaknesses/areas for improvement

Also provide:
- Chart data in the format: [{"criteria": "Task Achievement", "score": 7.5}, ...]
- 5-7 specific recommendations for improvement
- Overall strengths and areas for improvement`;
};
