# OpenAI Text Summarizer

A simple Node.js script that uses the OpenAI API to summarize local text files.

## Description

This project provides a minimal local script that reads a text file from your system and uses OpenAI's API to generate a concise summary of its contents.

## Prerequisites

- Node.js (v16 or higher)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Installation

1. Clone this repository:
```bash
git clone https://github.com/kimlesieur/openai-text-summarizer.git
cd openai-text-summarizer
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. Add your OpenAI API key to the `.env` file:
```
OPENAI_API_KEY=sk-your-actual-api-key-here
```

## Usage

Run the script with a path to any text file:

```bash
node index.js path/to/your/textfile.txt
```

Example:
```bash
node index.js ./sample.txt
```

## Features

- ✅ Read any local text file
- ✅ Generate concise summaries using GPT-4 Mini
- ✅ Display token usage
- ✅ Error handling for missing files and API keys

## Example Output

```
📖 Reading file: sample.txt
📝 File size: 1523 characters
🤖 Generating summary...

✅ Summary:

[Your AI-generated summary will appear here]

---
Tokens used: 245
```

## License

MIT
