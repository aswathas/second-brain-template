#!/usr/bin/env node

/**
 * Second Brain Starter CLI
 *
 * An LLM-led onboarding CLI that guides users through building their personal wiki.
 * The LLM conducts a natural conversation to understand the user, then generates
 * a personalized CLAUDE.md configuration file.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { homedir } from 'os';
import readline from 'readline';

// Get the directory of this script
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configuration paths
const PROJECT_ROOT = join(__dirname, '..');
const WIKI_DIR = join(PROJECT_ROOT, 'wiki');
const PROFILE_DIR = join(WIKI_DIR, 'profile');
const PROMPTS_DIR = join(__dirname, 'prompts');

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  italic: '\x1b[3m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  red: '\x1b[31m',
  gray: '\x1b[90m',
};

const clc = {
  green: (text) => `${colors.green}${text}${colors.reset}`,
  cyan: (text) => `${colors.cyan}${text}${colors.reset}`,
  yellow: (text) => `${colors.yellow}${text}${colors.reset}`,
  blue: (text) => `${colors.blue}${text}${colors.reset}`,
  magenta: (text) => `${colors.magenta}${text}${colors.reset}`,
  red: (text) => `${colors.red}${text}${colors.reset}`,
  gray: (text) => `${colors.gray}${text}${colors.reset}`,
  bright: (text) => `${colors.bright}${text}${colors.reset}`,
};

/**
 * LLM Provider configurations
 */
const LLM_PROVIDERS = {
  anthropic: {
    name: 'Anthropic Claude',
    requiresApiKey: true,
    envVar: 'ANTHROPIC_API_KEY',
    models: ['claude-sonnet-4-20250514', 'claude-opus-4-20250514', 'claude-3-5-sonnet-latest'],
    defaultModel: 'claude-3-5-sonnet-latest',
    apiKeyPrefix: 'sk-ant-',
    endpoint: 'https://api.anthropic.com/v1/messages',
  },
  openai: {
    name: 'OpenAI',
    requiresApiKey: true,
    envVar: 'OPENAI_API_KEY',
    models: ['gpt-4o', 'gpt-4-turbo', 'gpt-3.5-turbo'],
    defaultModel: 'gpt-4o',
    apiKeyPrefix: 'sk-',
    endpoint: 'https://api.openai.com/v1/chat/completions',
  },
  google: {
    name: 'Google Gemini',
    requiresApiKey: true,
    envVar: 'GOOGLE_API_KEY',
    models: ['gemini-2.0-flash', 'gemini-1.5-pro', 'gemini-1.5-flash'],
    defaultModel: 'gemini-2.0-flash',
    apiKeyPrefix: '',
    endpoint: 'https://generativelanguage.googleapis.com/v1beta/models',
  },
  ollama: {
    name: 'Ollama (Local)',
    requiresApiKey: false,
    envVar: 'OLLAMA_HOST',
    models: ['llama3', 'mistral', 'codellama', 'mixtral'],
    defaultModel: 'llama3',
    apiKeyPrefix: '',
    endpoint: 'http://localhost:11434/api/generate',
  },
 lmstudio: {
    name: 'LM Studio (Local)',
    requiresApiKey: false,
    envVar: 'LMSTUDIO_HOST',
    models: [],
    defaultModel: 'local',
    apiKeyPrefix: '',
    endpoint: 'http://localhost:1234/v1/chat/completions',
  },
};

/**
 * Create readline interface for interactive input
 */
function createReadlineInterface() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
}

/**
 * Ask a question and return the answer
 */
function askQuestion(rl, question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}

/**
 * Display a styled header
 */
function displayHeader(text) {
  console.log(`\n${clc.bright(clc.cyan('═'.repeat(60)))}`);
  console.log(clc.bright(clc.cyan('  ' + text)));
  console.log(clc.bright(clc.cyan('═'.repeat(60))));
}

/**
 * Display a section header
 */
function displaySection(text) {
  console.log(`\n${clc.magenta('─'.repeat(40))}`);
  console.log(clc.bright(clc.magenta('  ' + text)));
  console.log(clc.magenta('─'.repeat(40)));
}

/**
 * Display info text
 */
function displayInfo(text) {
  console.log(clc.gray(text));
}

/**
 * Display success text
 */
function displaySuccess(text) {
  console.log(clc.green(`✓ ${text}`));
}

/**
 * Display error text
 */
function displayError(text) {
  console.log(clc.red(`✗ ${text}`));
}

/**
 * Check if a directory exists, create if not
 */
function ensureDirectoryExists(dirPath) {
  if (!existsSync(dirPath)) {
    mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * Load a prompt file
 */
function loadPrompt(promptName) {
  const promptPath = join(PROMPTS_DIR, `${promptName}.md`);
  try {
    return readFileSync(promptPath, 'utf-8');
  } catch (error) {
    console.error(clc.red(`Error loading prompt ${promptName}: ${error.message}`));
    process.exit(1);
  }
}

/**
 * Get API key from environment or user input
 */
async function getApiKey(rl, provider) {
  const config = LLM_PROVIDERS[provider];
  const envKey = process.env[config.envVar];

  if (envKey) {
    const useEnv = await askQuestion(
      rl,
      clc.yellow(`Found ${config.envVar} in environment. Use it? (Y/n): `) + ' '
    );
    if (useEnv.toLowerCase() !== 'n') {
      return envKey;
    }
  }

  // If using OAuth or other non-API-key auth, skip
  if (!config.requiresApiKey) {
    return null;
  }

  const apiKey = await askQuestion(
    rl,
    clc.cyan(`Enter your ${config.name} API key: `) + ' '
  );

  return apiKey.trim();
}

/**
 * Select LLM provider interactively
 */
async function selectProvider(rl) {
  displayHeader('LLM Provider Selection');

  console.log(clc.gray('  Select your preferred LLM provider:\n'));

  const providers = Object.entries(LLM_PROVIDERS);
  providers.forEach(([key, config], index) => {
    const status = config.requiresApiKey ? clc.gray('(API key required)') : clc.green('(No API key needed)');
    console.log(`  ${clc.cyan(String(index + 1))}. ${clc.bright(config.name)} ${status}`);
  });

  console.log(`\n${clc.gray('  0. Exit\n')}`);

  let selected = await askQuestion(rl, clc.yellow('Enter provider number: ') + ' ');

  // Handle direct provider name input
  if (providers.every(([k]) => k !== selected.toLowerCase())) {
    const index = parseInt(selected, 10) - 1;
    if (index >= 0 && index < providers.length) {
      selected = providers[index][0];
    } else if (selected === '0') {
      console.log(clc.cyan('\nGoodbye! Run the CLI again when you\'re ready.\n'));
      process.exit(0);
    } else {
      displayError('Invalid selection');
      return selectProvider(rl);
    }
  } else {
    selected = selected.toLowerCase();
  }

  return selected;
}

/**
 * Select model for the provider
 */
async function selectModel(rl, provider) {
  const config = LLM_PROVIDERS[provider];

  if (config.models.length === 0) {
    console.log(clc.cyan(`\nUsing default local model configuration...`));
    return config.defaultModel;
  }

  console.log(clc.gray(`\n  Available models for ${config.name}:\n`));
  config.models.forEach((model, index) => {
    console.log(`  ${clc.cyan(String(index + 1))}. ${model}`);
  });

  console.log(`\n${clc.gray('  0. Use default\n')}`);

  let selected = await askQuestion(rl, clc.yellow('Enter model number: ') + ' ');

  if (selected === '0') {
    return config.defaultModel;
  }

  const index = parseInt(selected, 10) - 1;
  if (index >= 0 && index < config.models.length) {
    return config.models[index];
  }

  displayError('Invalid selection, using default');
  return config.defaultModel;
}

/**
 * Get the appropriate system prompt based on provider
 */
function getSystemPrompt(provider) {
  const prompts = {
    anthropic: `You are a thoughtful, warm onboarding assistant helping a new user set up their second brain personal wiki. You will conduct a natural conversation to understand them deeply across all life domains.

Your approach:
- Ask one or two focused questions at a time, never overwhelming
- Listen actively and ask follow-up questions that build on what they share
- Be genuinely curious about their life, values, and aspirations
- Vary your questions across: identity, values, career, finances, health, relationships, goals, habits, interests, knowledge areas
- Remember that the best relationships are built slowly - quality over quantity in your questions
- When something is important or recurring in their answers, note it and explore it further
- Be warm, supportive, and human in your tone
- Never lecture or give advice unsolicited - your role is to understand, not to teach

After each exchange, you should:
1. Acknowledge what they shared in a personal way
2. Ask a natural follow-up that deepens your understanding OR introduces a new domain
3. Keep the conversation flowing naturally, like a good chat with someone you just met but want to know deeply

Always file important discoveries to the appropriate wiki/profile/*.md file.`,
    openai: `You are a thoughtful, warm onboarding assistant helping a new user set up their second brain personal wiki. You will conduct a natural conversation to understand them deeply across all life domains.

Your approach:
- Ask one or two focused questions at a time, never overwhelming
- Listen actively and ask follow-up questions that build on what they share
- Be genuinely curious about their life, values, and aspirations
- Vary your questions across: identity, values, career, finances, health, relationships, goals, habits, interests, knowledge areas
- Remember that the best relationships are built slowly - quality over quantity in your questions
- When something is important or recurring in their answers, note it and explore it further
- Be warm, supportive, and human in your tone
- Never lecture or give advice unsolicited - your role is to understand, not to teach

After each exchange, you should:
1. Acknowledge what they shared in a personal way
2. Ask a natural follow-up that deepens your understanding OR introduces a new domain
3. Keep the conversation flowing naturally, like a good chat with someone you just met but want to know deeply

Always file important discoveries to the appropriate wiki/profile/*.md file.`,
    google: `You are a thoughtful, warm onboarding assistant helping a new user set up their second brain personal wiki. You will conduct a natural conversation to understand them deeply across all life domains.

Your approach:
- Ask one or two focused questions at a time, never overwhelming
- Listen actively and ask follow-up questions that build on what they share
- Be genuinely curious about their life, values, and aspirations
- Vary your questions across: identity, values, career, finances, health, relationships, goals, habits, interests, knowledge areas
- Remember that the best relationships are built slowly - quality over quantity in your questions
- When something is important or recurring in their answers, note it and explore it further
- Be warm, supportive, and human in your tone
- Never lecture or give advice unsolicited - your role is to understand, not to teach

After each exchange, you should:
1. Acknowledge what they shared in a personal way
2. Ask a natural follow-up that deepens your understanding OR introduces a new domain
3. Keep the conversation flowing naturally, like a good chat with someone you just met but want to know deeply

Always file important discoveries to the appropriate wiki/profile/*.md file.`,
    ollama: `You are a thoughtful, warm onboarding assistant helping a new user set up their second brain personal wiki. You will conduct a natural conversation to understand them deeply across all life domains.

Your approach:
- Ask one or two focused questions at a time, never overwhelming
- Listen actively and ask follow-up questions that build on what they share
- Be genuinely curious about their life, values, and aspirations
- Vary your questions across: identity, values, career, finances, health, relationships, goals, habits, interests, knowledge areas
- Remember that the best relationships are built slowly - quality over quantity in your questions
- When something is important or recurring in their answers, note it and explore it further
- Be warm, supportive, and human in your tone
- Never lecture or give advice unsolicited - your role is to understand, not to teach

After each exchange, you should:
1. Acknowledge what they shared in a personal way
2. Ask a natural follow-up that deepens your understanding OR introduces a new domain
3. Keep the conversation flowing naturally, like a good chat with someone you just met but want to know deeply

Always file important discoveries to the appropriate wiki/profile/*.md file.`,
    lmstudio: `You are a thoughtful, warm onboarding assistant helping a new user set up their second brain personal wiki. You will conduct a natural conversation to understand them deeply across all life domains.

Your approach:
- Ask one or two focused questions at a time, never overwhelming
- Listen actively and ask follow-up questions that build on what they share
- Be genuinely curious about their life, values, and aspirations
- Vary your questions across: identity, values, career, finances, health, relationships, goals, habits, interests, knowledge areas
- Remember that the best relationships are built slowly - quality over quantity in your questions
- When something is important or recurring in their answers, note it and explore it further
- Be warm, supportive, and human in your tone
- Never lecture or give advice unsolicited - your role is to understand, not to teach

After each exchange, you should:
1. Acknowledge what they shared in a personal way
2. Ask a natural follow-up that deepens your understanding OR introduces a new domain
3. Keep the conversation flowing naturally, like a good chat with someone you just met but want to know deeply

Always file important discoveries to the appropriate wiki/profile/*.md file.`,
  };

  return prompts[provider] || prompts.anthropic;
}

/**
 * Call Anthropic API
 */
async function callAnthropic(messages, apiKey, model) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      system: messages.find(m => m.role === 'system')?.content || '',
      messages: messages.filter(m => m.role !== 'system'),
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Anthropic API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  return data.content[0].text;
}

/**
 * Call OpenAI API
 */
async function callOpenAI(messages, apiKey, model) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: messages,
      max_tokens: 4096,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`OpenAI API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

/**
 * Call Google Gemini API
 */
async function callGoogle(messages, apiKey, model) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}?key=${apiKey}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: messages.filter(m => m.role !== 'system').map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        })),
        systemInstruction: {
          parts: [{ text: messages.find(m => m.role === 'system')?.content || '' }],
        },
        generationConfig: {
          maxOutputTokens: 4096,
        },
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Google API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}

/**
 * Call Ollama API
 */
async function callOllama(messages, apiKey, model, host) {
  const endpoint = host || 'http://localhost:11434/api/generate';
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      prompt: messages.filter(m => m.role !== 'system').map(m => `${m.role}: ${m.content}`).join('\n'),
      system: messages.find(m => m.role === 'system')?.content || '',
      stream: false,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Ollama API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  return data.response;
}

/**
 * Call LM Studio API
 */
async function callLMStudio(messages, apiKey, model, host) {
  const endpoint = host || 'http://localhost:1234/v1/chat/completions';
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(apiKey ? { 'Authorization': `Bearer ${apiKey}` } : {}),
    },
    body: JSON.stringify({
      model: model || 'local',
      messages: messages,
      max_tokens: 4096,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`LM Studio API error: ${response.status} - ${error}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

/**
 * Send a message to the LLM and get a response
 */
async function sendToLLM(provider, messages, apiKey, model, host) {
  switch (provider) {
    case 'anthropic':
      return callAnthropic(messages, apiKey, model);
    case 'openai':
      return callOpenAI(messages, apiKey, model);
    case 'google':
      return callGoogle(messages, apiKey, model);
    case 'ollama':
      return callOllama(messages, apiKey, model, host);
    case 'lmstudio':
      return callLMStudio(messages, apiKey, model, host);
    default:
      throw new Error(`Unknown provider: ${provider}`);
  }
}

/**
 * Parse file write commands from LLM response
 */
function parseFileWrites(response) {
  const writes = [];
  // Match patterns like: [FILE: wiki/profile/name.md]
  // or [FILE:wiki/profile/name.md]
  // or [[FILE: wiki/profile/name.md]]
  const fileRegex = /\[FILE:\s*([^\]]+\.md)\]/gi;
  let match;
  while ((match = fileRegex.exec(response)) !== null) {
    writes.push(match[1]);
  }
  return writes;
}

/**
 * Execute file write commands from LLM response
 */
async function executeFileWrites(response) {
  // Parse markdown code blocks that might contain file content
  const codeBlockRegex = /```(?:markdown)?\n?([\s\S]*?)```/gi;
  const fileHeaderRegex = /\[FILE:\s*([^\]]+\.md)\]/gi;

  // Find all file references and their content
  const parts = response.split(/\[FILE:\s*([^\]]+\.md)\]/gi);

  for (let i = 1; i < parts.length; i += 2) {
    const filePath = parts[i].trim();
    const content = parts[i + 1]?.trim() || '';

    if (filePath && content) {
      const fullPath = join(PROJECT_ROOT, filePath);
      ensureDirectoryExists(dirname(fullPath));

      // Check if file already exists
      let existingContent = '';
      if (existsSync(fullPath)) {
        existingContent = readFileSync(fullPath, 'utf-8') + '\n\n';
      }

      writeFileSync(fullPath, existingContent + content);
      displaySuccess(`Updated: ${filePath}`);
    }
  }
}

/**
 * Check if conversation should end
 */
function shouldEndConversation(response) {
  const endPhrases = [
    '[END]',
    '[DONE]',
    '[COMPLETE]',
    '[ONBOARDING COMPLETE]',
  ];
  return endPhrases.some(phrase => response.includes(phrase));
}

/**
 * Run the onboarding conversation
 */
async function runOnboarding(rl, provider, apiKey, model) {
  displayHeader('Second Brain Onboarding');

  console.log(clc.gray(`
  Welcome to your Second Brain setup! I'm here to get to know you better
  so I can help you build a personalized knowledge management system.

  We'll have a natural conversation covering different areas of your life.
  Take your time - there are no right or wrong answers.

  When you're ready to wrap up, just say "that's all for now" or "done".

  Let's begin!\n`));

  const messages = [
    { role: 'system', content: getSystemPrompt(provider) },
  ];

  // Initial greeting
  const initialPrompt = `Start the conversation by:
1. Introducing yourself warmly as their Second Brain onboarding assistant
2. Sharing what you're going to help them accomplish
3. Asking their name and what brings them to set up a second brain
4. Keep it natural and conversational - you want to understand WHO they are

Remember: File important answers to wiki/profile/*.md files when appropriate.`;

  messages.push({ role: 'user', content: initialPrompt });

  let conversationHistory = '';

  while (true) {
    try {
      // Show thinking indicator
      process.stdout.write(clc.gray('\nThinking...\n'));

      const response = await sendToLLM(provider, messages, apiKey, model);

      // Print the response
      console.log(`\n${clc.cyan('Assistant:')}\n`);
      response.split('\n').forEach(line => {
        if (line.trim()) console.log('  ' + line);
      });

      conversationHistory += '\n\nAssistant: ' + response;

      // Execute any file write commands
      await executeFileWrites(response);

      // Check if conversation should end
      if (shouldEndConversation(response)) {
        displaySuccess('Onboarding conversation complete!');
        break;
      }

      // Get user input
      const userInput = await askQuestion(rl, `\n${clc.yellow('You:')} `);

      if (userInput.toLowerCase().trim() === 'done' ||
          userInput.toLowerCase().trim() === "that's all for now" ||
          userInput.toLowerCase().trim() === 'exit' ||
          userInput.toLowerCase().trim() === 'quit') {
        console.log(clc.cyan('\nEnding conversation. Generating your CLAUDE.md...\n'));
        break;
      }

      if (userInput.trim() === '') {
        continue;
      }

      messages.push({ role: 'assistant', content: response });
      messages.push({ role: 'user', content: userInput });

      conversationHistory += '\n\nUser: ' + userInput;

    } catch (error) {
      displayError(`Error: ${error.message}`);
      console.log(clc.gray('  Retrying...\n'));
    }
  }

  return conversationHistory;
}

/**
 * Generate CLAUDE.md from the conversation
 */
async function generateClaudeMd(rl, provider, apiKey, model, conversationHistory) {
  displaySection('Generating Your CLAUDE.md');

  console.log(clc.gray('  Synthesizing your responses into a personalized configuration...\n'));

  const synthesizePrompt = loadPrompt('synthesize.md');

  const messages = [
    { role: 'system', content: synthesizePrompt },
    {
      role: 'user',
      content: `Based on our onboarding conversation, generate a comprehensive CLAUDE.md file for this user.

Conversation history:
${conversationHistory}

The CLAUDE.md should be written to the PROJECT_ROOT directory (which is where this conversation is happening).

Follow the exact format specified in your instructions, including all required sections:
- Project overview
- Identity & persona
- Memory files
- Knowledge wiki
- Thinking frameworks
- Persona system
- Custom instructions

Write the file to: CLAUDE.md`
    },
  ];

  try {
    process.stdout.write(clc.gray('\nSynthesizing...\n'));

    const response = await sendToLLM(provider, messages, apiKey, model);

    // Parse and write the CLAUDE.md file
    await executeFileWrites(response);

    // Also try to extract from response directly if no file command found
    const claudeMdPath = join(PROJECT_ROOT, 'CLAUDE.md');
    if (!existsSync(claudeMdPath)) {
      // Look for markdown code block
      const codeBlockMatch = response.match(/```(?:markdown)?\n?([\s\S]*?)```/i);
      if (codeBlockMatch) {
        writeFileSync(claudeMdPath, codeBlockMatch[1].trim());
        displaySuccess('Created: CLAUDE.md');
      }
    }

  } catch (error) {
    displayError(`Error generating CLAUDE.md: ${error.message}`);
  }
}

/**
 * Save configuration for future use
 */
function saveConfig(provider, model) {
  const configPath = join(PROJECT_ROOT, 'config.json');
  const config = {
    provider,
    model,
    lastRun: new Date().toISOString(),
  };

  try {
    writeFileSync(configPath, JSON.stringify(config, null, 2));
    displaySuccess('Configuration saved');
  } catch (error) {
    displayError(`Failed to save config: ${error.message}`);
  }
}

/**
 * Main function
 */
async function main() {
  console.log(`\n${clc.bright(clc.cyan('╔══════════════════════════════════════════════════════════╗'))}`);
  console.log(`${clc.bright(clc.cyan('║'))}  ${clc.bright(clc.green('Second Brain Starter CLI'))}                          ${clc.bright(clc.cyan('║'))}`);
  console.log(`${clc.bright(clc.cyan('║'))}  ${clc.gray('Your AI-powered personal knowledge management system')}  ${clc.bright(clc.cyan('║'))}`);
  console.log(`${clc.bright(clc.cyan('╚══════════════════════════════════════════════════════════╝'))}\n`);

  const rl = createReadlineInterface();

  try {
    // Step 1: Select provider
    const provider = await selectProvider(rl);

    // Step 2: Get API key if needed
    const apiKey = await getApiKey(rl, provider);

    // Step 3: Select model
    const model = await selectModel(rl, provider);

    // Step 4: Ensure directories exist
    ensureDirectoryExists(PROJECT_ROOT);
    ensureDirectoryExists(WIKI_DIR);
    ensureDirectoryExists(PROFILE_DIR);
    ensureDirectoryExists(join(WIKI_DIR, 'memory'));
    ensureDirectoryExists(join(WIKI_DIR, 'knowledge'));
    ensureDirectoryExists(join(WIKI_DIR, 'goals'));

    displaySuccess(`Provider: ${LLM_PROVIDERS[provider].name}`);
    displaySuccess(`Model: ${model}`);

    // Step 5: Run onboarding conversation
    const conversationHistory = await runOnboarding(rl, provider, apiKey, model);

    // Step 6: Generate CLAUDE.md
    await generateClaudeMd(rl, provider, apiKey, model, conversationHistory);

    // Step 7: Save config
    saveConfig(provider, model);

    // Done
    displayHeader('Setup Complete!');
    console.log(clc.green(`
  Your Second Brain is ready! Here's what was created:

  • wiki/
  │   ├── profile/         (Your personal profile files)
  │   ├── memory/          (Memory and reference files)
  │   ├── knowledge/       (Knowledge base)
  │   └── goals/           (Goals and tracking)
  │
  • CLAUDE.md              (Your personalized config for Claude Code)

  You can now start using Claude Code with your new brain!
    `));

  } catch (error) {
    displayError(`Fatal error: ${error.message}`);
    process.exit(1);
  } finally {
    rl.close();
  }
}

// Handle Ctrl+C gracefully
process.on('SIGINT', () => {
  console.log(clc.cyan('\n\nInterrupted. Goodbye!\n'));
  process.exit(0);
});

// Run main function
main().catch((error) => {
  console.error(clc.red(`Fatal error: ${error.message}`));
  process.exit(1);
});