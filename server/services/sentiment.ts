// VADER sentiment analysis implementation
// This is a simplified version - in production, use the actual VADER library

interface SentimentResult {
  compound: number; // Overall sentiment score (-1 to 1)
  positive: number;
  negative: number;
  neutral: number;
  keywords: string[];
}

// Simple sentiment word lexicon
const POSITIVE_WORDS = [
  'awesome', 'excellent', 'great', 'good', 'amazing', 'fantastic', 'wonderful',
  'brilliant', 'outstanding', 'superb', 'perfect', 'love', 'happy', 'excited',
  'thrilled', 'pleased', 'satisfied', 'delighted', 'enjoy', 'appreciate',
  'thank', 'thanks', 'grateful', 'success', 'achievement', 'progress',
  'improvement', 'solution', 'accomplished', 'completed', 'finished'
];

const NEGATIVE_WORDS = [
  'terrible', 'awful', 'bad', 'horrible', 'disgusting', 'hate', 'angry',
  'frustrated', 'annoyed', 'disappointed', 'upset', 'sad', 'depressed',
  'stressed', 'overwhelmed', 'burnout', 'exhausted', 'tired', 'problem',
  'issue', 'bug', 'error', 'fail', 'failure', 'broken', 'wrong', 'difficult',
  'hard', 'impossible', 'struggle', 'worried', 'concern', 'confused',
  'deadline', 'pressure', 'rush', 'urgent', 'crisis', 'emergency'
];

const BURNOUT_KEYWORDS = [
  'burnout', 'exhausted', 'overwhelmed', 'stressed', 'too much work',
  'can\'t handle', 'breaking point', 'need help', 'too many', 'overloaded',
  'deadline pressure', 'working late', 'no time', 'impossible', 'give up'
];

const EMOJI_SENTIMENT: { [key: string]: number } = {
  '😀': 0.8, '😃': 0.8, '😄': 0.9, '😁': 0.8, '😆': 0.7, '😅': 0.6,
  '🤣': 0.8, '😂': 0.8, '🙂': 0.5, '🙃': 0.3, '😉': 0.6, '😊': 0.7,
  '😇': 0.8, '🥰': 0.9, '😍': 0.9, '🤩': 0.9, '😘': 0.8, '😗': 0.6,
  '😙': 0.6, '😚': 0.7, '😋': 0.7, '😛': 0.6, '😜': 0.6, '🤪': 0.5,
  '😝': 0.5, '🤑': 0.4, '🤗': 0.8, '🤭': 0.3, '🤫': 0.2, '🤔': 0.1,
  '🤐': 0.0, '🤨': -0.2, '😐': 0.0, '😑': -0.1, '😶': 0.0, '😏': 0.2,
  '😒': -0.4, '🙄': -0.3, '😬': -0.2, '🤥': -0.3, '😔': -0.5, '😕': -0.4,
  '🙁': -0.5, '☹️': -0.6, '😣': -0.5, '😖': -0.5, '😫': -0.6, '😩': -0.7,
  '🥺': -0.3, '😢': -0.7, '😭': -0.8, '😤': -0.5, '😠': -0.7, '😡': -0.8,
  '🤬': -0.9, '🤯': -0.4, '😳': -0.3, '🥵': -0.4, '🥶': -0.4, '😱': -0.6,
  '😨': -0.6, '😰': -0.6, '😥': -0.5, '😓': -0.4,
  '👍': 0.6, '👎': -0.6, '👌': 0.7, '✅': 0.8, '❌': -0.7, '💯': 0.9,
  '🔥': 0.7, '💪': 0.8, '🎉': 0.9, '🎊': 0.8, '🚀': 0.8, '⭐': 0.7,
  '💡': 0.6, '❤️': 0.9, '💚': 0.8, '💙': 0.8, '💜': 0.8, '🧡': 0.8,
  '💛': 0.8, '🤍': 0.7, '🖤': -0.2, '💔': -0.8, '💢': -0.7, '💥': 0.3
};

export function analyzeSentiment(text: string): SentimentResult {
  if (!text || text.trim().length === 0) {
    return {
      compound: 0,
      positive: 0,
      negative: 0,
      neutral: 1,
      keywords: []
    };
  }

  const words = text.toLowerCase().replace(/[^\w\s]/g, ' ').split(/\s+/);
  const keywords: string[] = [];
  
  let positiveScore = 0;
  let negativeScore = 0;
  let wordCount = 0;

  // Analyze words
  for (const word of words) {
    if (word.length < 2) continue;
    
    wordCount++;
    
    if (POSITIVE_WORDS.includes(word)) {
      positiveScore += 1;
      keywords.push(word);
    } else if (NEGATIVE_WORDS.includes(word)) {
      negativeScore += 1;
      keywords.push(word);
    }
    
    // Check for burnout keywords
    if (BURNOUT_KEYWORDS.some(keyword => text.toLowerCase().includes(keyword))) {
      negativeScore += 2; // Give extra weight to burnout indicators
      if (!keywords.includes(word)) {
        keywords.push(word);
      }
    }
  }

  // Analyze emojis
  let emojiScore = 0;
  let emojiCount = 0;
  
  for (const char of text) {
    if (EMOJI_SENTIMENT[char]) {
      emojiScore += EMOJI_SENTIMENT[char];
      emojiCount++;
    }
  }

  // Calculate normalized scores
  const totalSentimentWords = positiveScore + negativeScore;
  let positive = totalSentimentWords > 0 ? positiveScore / totalSentimentWords : 0;
  let negative = totalSentimentWords > 0 ? negativeScore / totalSentimentWords : 0;
  let neutral = Math.max(0, 1 - positive - negative);

  // Factor in emoji sentiment
  if (emojiCount > 0) {
    const avgEmojiSentiment = emojiScore / emojiCount;
    if (avgEmojiSentiment > 0) {
      positive = Math.min(1, positive + avgEmojiSentiment * 0.3);
    } else {
      negative = Math.min(1, negative + Math.abs(avgEmojiSentiment) * 0.3);
    }
    neutral = Math.max(0, 1 - positive - negative);
  }

  // Calculate compound score
  let compound = positive - negative;
  
  // Boost negative score for burnout keywords
  if (BURNOUT_KEYWORDS.some(keyword => text.toLowerCase().includes(keyword))) {
    compound -= 0.3;
  }

  // Normalize compound to -1 to 1 range
  compound = Math.max(-1, Math.min(1, compound));

  return {
    compound,
    positive,
    negative,
    neutral,
    keywords: Array.from(new Set(keywords)) // Remove duplicates
  };
}

export function getSentimentLabel(compound: number): string {
  if (compound >= 0.6) return 'excellent';
  if (compound >= 0.2) return 'good';
  if (compound >= -0.2) return 'neutral';
  if (compound >= -0.6) return 'poor';
  return 'critical';
}

export function isBurnoutRisk(sentiment: SentimentResult, text: string): boolean {
  // Check for burnout keywords
  const hasBurnoutKeywords = BURNOUT_KEYWORDS.some(keyword => 
    text.toLowerCase().includes(keyword)
  );
  
  // Low sentiment score
  const lowSentiment = sentiment.compound <= -0.4;
  
  // High negative sentiment
  const highNegative = sentiment.negative >= 0.6;
  
  return hasBurnoutKeywords || (lowSentiment && highNegative);
}
