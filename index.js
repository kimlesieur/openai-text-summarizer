#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import OpenAI from 'openai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Summarizes a text file using OpenAI's API
 * @param {string} filePath - Path to the text file to summarize
 */
async function summarizeTextFile(filePath) {
  try {
    // Check if API key is set
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY not found. Please create a .env file with your API key.');
    }

    // Initialize OpenAI client
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    // Read the file
    console.log(`📖 Reading file: ${filePath}`);
    const fileContent = fs.readFileSync(filePath, 'utf-8');

    if (!fileContent.trim()) {
      throw new Error('File is empty');
    }

    console.log(`📝 File size: ${fileContent.length} characters`);
    console.log('🤖 Generating summary...\n');

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that creates concise summaries of text documents. Provide clear, accurate summaries that capture the key points.',
        },
        {
          role: 'user',
          content: `Please summarize the following text:\n\n${fileContent}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const summary = completion.choices[0].message.content;

    console.log('✅ Summary:\n');
    console.log(summary);
    console.log('\n---');
    console.log(`Tokens used: ${completion.usage.total_tokens}`);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

// Main execution
const filePath = process.argv[2];

if (!filePath) {
  console.error('Usage: node index.js <path-to-text-file>');
  console.error('Example: node index.js ./sample.txt');
  process.exit(1);
}

// Resolve the file path
const resolvedPath = path.resolve(filePath);

if (!fs.existsSync(resolvedPath)) {
  console.error(`❌ File not found: ${resolvedPath}`);
  process.exit(1);
}

summarizeTextFile(resolvedPath);

