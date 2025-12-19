const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function listModels() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.error('❌ GEMINI_API_KEY not found in environment');
    return;
  }

  console.log('🔑 API Key:', apiKey.substring(0, 20) + '...');
  console.log('\n📋 Checking available Gemini models...\n');

  const genAI = new GoogleGenerativeAI(apiKey);

  try {
    // Try to list models
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();

    if (data.models && data.models.length > 0) {
      console.log('✅ Available models:');
      data.models.forEach(model => {
        console.log(`  - ${model.name.replace('models/', '')}`);
        if (model.supportedGenerationMethods && model.supportedGenerationMethods.includes('generateContent')) {
          console.log(`    ✓ Supports generateContent`);
        }
      });
    } else {
      console.log('⚠️  No models found');
    }

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.error('\n💡 Possible issues:');
    console.error('  1. Invalid API key');
    console.error('  2. API key not enabled for Gemini API');
    console.error('  3. Network/firewall issues');
    console.error('\n🔗 Get a valid API key at: https://ai.google.dev/');
  }
}

listModels();
