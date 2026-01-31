const express = require('express');
const router = express.Router();
const { 
  getTranslatedContent, 
  getAvailableLanguages, 
  getContentByTopic 
} = require('../controllers/languageController');
const { generateOdiaAudio, generateAudioForContent } = require('../services/ttsService');

router.get('/content/:contentId/:language', getTranslatedContent);
router.get('/content/:contentId', getAvailableLanguages);
router.get('/content', getContentByTopic);

// TTS endpoints
router.post('/tts/odia', async (req, res) => {
  try {
    const { text } = req.body;
    const result = await generateOdiaAudio(text);
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/tts/content/:contentId', async (req, res) => {
  try {
    const { contentId } = req.params;
    const { language } = req.body;
    const result = await generateAudioForContent(contentId, language);
    res.json(result);
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;