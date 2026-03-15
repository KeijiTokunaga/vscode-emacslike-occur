import { generateOccurLines } from '../logic';

describe('generateOccurLines', () => {
    const sampleText = "apple\nbanana\ncherry\napple pie";

    test('matches multiple lines with simple string', () => {
        const result = generateOccurLines(sampleText, "apple");
        expect(result).toBe("1:apple\n4:apple pie\n");
    });

    test('matches with regexp', () => {
        const result = generateOccurLines(sampleText, "a.p");
        expect(result).toBe("1:apple\n4:apple pie\n");
    });

    test('returns empty string if no match', () => {
        const result = generateOccurLines(sampleText, "zebra");
        expect(result).toBe("");
    });

    test('returns empty string if pattern is empty', () => {
        const result = generateOccurLines(sampleText, "");
        expect(result).toBe("");
    });
});
