const Content = require('../models/Content');

exports.getTranslatedContent = async (req, res) => {
  try {
    const { contentId, language = 'english' } = req.params;
    const validLanguages = ['english', 'odia', 'hindi', 'santali'];
    
    if (!validLanguages.includes(language)) {
      return res.status(400).json({ 
        success: false, 
        message: `Unsupported language. Supported: ${validLanguages.join(', ')}` 
      });
    }

    const content = await Content.findOne({ contentId });
    
    if (!content) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    const translation = content.translations[language] || content.translations.english;
    
    if (!translation || !translation.question) {
      return res.status(404).json({ 
        success: false, 
        message: `Translation not available for ${language}` 
      });
    }

    const response = {
      contentId: content.contentId,
      class: content.class,
      subject: content.subject,
      topic: content.topic,
      difficulty: content.difficulty,
      question: translation.question,
      options: translation.options,
      explanation: translation.explanation,
      hints: translation.hints,
      correctAnswer: content.correctAnswer,
      media: content.media,
      estimatedTime: content.estimatedTime,
      points: content.points
    };

    // Apply low-bandwidth optimization if requested
    if (req.headers['x-low-bandwidth'] === 'true') {
      delete response.media;
      delete response.hints;
    }

    res.json({
      success: true,
      language: language,
      content: response
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAvailableLanguages = async (req, res) => {
  try {
    const { contentId } = req.params;
    
    const content = await Content.findOne({ contentId });
    if (!content) {
      return res.status(404).json({ success: false, message: 'Content not found' });
    }

    const availableLanguages = [];
    for (const [lang, translation] of Object.entries(content.translations)) {
      if (translation && translation.question) {
        availableLanguages.push(lang);
      }
    }

    res.json({ success: true, availableLanguages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getContentByTopic = async (req, res) => {
  try {
    const { class: studentClass, subject, topic, language = 'english' } = req.query;
    
    const query = { class: studentClass };
    if (subject) query.subject = subject;
    if (topic) query.topic = topic;

    const contents = await Content.find(query);
    
    const simplifiedContents = contents.map(content => {
      const translation = content.translations[language] || content.translations.english;
      return {
        contentId: content.contentId,
        topic: content.topic,
        question: translation?.question || 'Translation not available',
        difficulty: content.difficulty,
        estimatedTime: content.estimatedTime,
        points: content.points
      };
    });

    res.json({ success: true, contents: simplifiedContents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};