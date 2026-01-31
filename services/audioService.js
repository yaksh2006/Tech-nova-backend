const axios = require('axios');

class AudioService {
  constructor() {
    this.providers = {
      google: this.generateGoogleTTS,
      aws: this.generateAWSPolly,
      azure: this.generateAzureTTS
    };
  }

  async generateSpeech(text, language, provider = 'google') {
    try {
      const audioUrl = await this.providers[provider](text, language);
      return { success: true, audioUrl };
    } catch (error) {
      console.error('Audio generation error:', error);
      return { success: false, error: error.message };
    }
  }

  async generateGoogleTTS(text, language) {
    // Map languages to Google TTS codes
    const languageCodes = {
      english: 'en-US',
      hindi: 'hi-IN',
      odia: 'or-IN'
    };

    const response = await axios.post(
      `https://texttospeech.googleapis.com/v1/text:synthesize`,
      {
        input: { text },
        voice: { languageCode: languageCodes[language], ssmlGender: 'NEUTRAL' },
        audioConfig: { audioEncoding: 'MP3' }
      },
      {
        params: { key: process.env.GOOGLE_TTS_API_KEY }
      }
    );

    return `data:audio/mp3;base64,${response.data.audioContent}`;
  }

  async generateAWSPolly(text, language) {
    // AWS Polly implementation
    // This would require AWS SDK setup
    return `https://your-audio-bucket.s3.amazonaws.com/${Date.now()}.mp3`;
  }

  // Batch generate audio for content
  async generateContentAudio(contentId, language) {
    const content = await Content.findById(contentId);
    const audioPromises = [];

    // Generate audio for all text elements
    if (content.translations[language]?.question) {
      audioPromises.push(
        this.generateSpeech(content.translations[language].question, language)
      );
    }

    // Generate audio for options
    if (content.translations[language]?.options) {
      content.translations[language].options.forEach(option => {
        audioPromises.push(this.generateSpeech(option, language));
      });
    }

    const results = await Promise.all(audioPromises);
    return results;
  }
}

module.exports = new AudioService();