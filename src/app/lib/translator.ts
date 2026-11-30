export type TranslationRequest = {
  text: string;
  sourceLanguage: string;
  targetLanguage: string;
};

export type TranslationResult = {
  originalText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  engineUsed: string;
  latencyMs: number;
};

export async function translateText(
  request: TranslationRequest
): Promise<TranslationResult> {
  const startTime = Date.now();

  // Temporary test response.
  // We will connect the real AI translation engine next.
  const translatedText = `Translation from ${request.sourceLanguage} to ${request.targetLanguage} will appear here once the AI engine is connected.`;

  return {
    originalText: request.text,
    translatedText,
    sourceLanguage: request.sourceLanguage,
    targetLanguage: request.targetLanguage,
    engineUsed: "Demo",
    latencyMs: Date.now() - startTime,
  };
}