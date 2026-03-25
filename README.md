# word2pdf

A command-line tool to convert Word documents to PDF using LibreOffice.

## Prerequisites

- [LibreOffice](https://www.libreoffice.org/download/download/) must be installed

## Installation

```bash
npm install -g @muxik/word2pdf
```

## Usage

```bash
# Basic usage
word2pdf input.docx

# Specify output file
word2pdf input.docx -o output.pdf

# Specify output directory
word2pdf input.docx -d ./pdf

# Force overwrite existing files
word2pdf input.docx -f

# Check LibreOffice installation
word2pdf check

# Verbose output
word2pdf input.docx -v
```

## Options

| Option | Description |
|--------|-------------|
| `-o, --output <file>` | Output PDF file path |
| `-d, --output-dir <dir>` | Output directory (default: current directory) |
| `-f, --force` | Overwrite existing output files |
| `-v, --verbose` | Show verbose output |
| `check` | Check if LibreOffice is installed |

## License

ISC
